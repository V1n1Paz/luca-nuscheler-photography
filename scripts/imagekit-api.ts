import { createInterface } from 'node:readline/promises';
import { Writable } from 'node:stream';
import { setTimeout as wait } from 'node:timers/promises';

// Apenas mensagens fixas ou contagens podem chegar ao terminal ou aos logs do CI.
export class ImageKitError extends Error {}

export async function readKey(): Promise<string> {
  if (!process.stdin.isTTY) return '';
  const silent = new Writable({ write(_chunk, _encoding, done) { done(); } });
  const input = createInterface({ input: process.stdin, output: silent, terminal: true, historySize: 0 });
  try {
    process.stdout.write('Chave privada restrita do ImageKit (entrada oculta): ');
    return (await input.question('')).trim();
  } finally {
    input.close();
    process.stdout.write('\n');
  }
}

export async function getList(
  resource: 'files' | 'customMetadataFields',
  key: string,
  params?: URLSearchParams,
): Promise<unknown[]> {
  const url = new URL('https://api.imagekit.io/v1/' + resource);
  if (params) url.search = params.toString();
  if (!key || key.startsWith('public_') || /[\s:]/.test(key)) {
    throw new ImageKitError('Use a chave privada restrita no terminal interativo ou em IMAGEKIT_PRIVATE_KEY no CI.');
  }
  const authorization = 'Basic ' + Buffer.from(key + ':').toString('base64');
  const attempts = 3;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    const delay = 500 * 2 ** (attempt - 1);
    try {
      const response = await fetch(url, {
        method: 'GET',
        redirect: 'error',
        signal: AbortSignal.timeout(15000),
        headers: { Authorization: authorization },
      });
      if (response.status === 200) {
        const items: unknown = await response.json();
        if (!Array.isArray(items)) throw new ImageKitError('Resposta inesperada da API do ImageKit.');
        return items;
      }

      await response.body?.cancel();
      const status = response.status;
      if (status === 401) throw new ImageKitError('HTTP 401. Confira a chave privada da conta.');
      if (status === 403) throw new ImageKitError('HTTP 403. Confira a permissão de leitura de mídia.');
      if (status === 429) {
        // X-RateLimit-Reset do ImageKit é um intervalo em milissegundos.
        const reset = Number(response.headers.get('X-RateLimit-Reset'));
        if (attempt === attempts || reset > 60000 || !Number.isFinite(reset)) {
          throw new ImageKitError('HTTP 429. Limite do ImageKit atingido. Aguarde antes de repetir.');
        }
        await wait(reset > 0 ? reset : delay);
        continue;
      }
      if (status < 500 || attempt === attempts) {
        throw new ImageKitError('HTTP ' + status + ' na consulta ao ImageKit.');
      }
    } catch (error) {
      if (error instanceof ImageKitError) throw error;
      if (error instanceof SyntaxError) throw new ImageKitError('JSON inválido na resposta do ImageKit.');
      // Não propagar mensagens de terceiros, URLs ou cabeçalhos de autenticação.
      if (attempt === attempts) break;
    }
    await wait(delay);
  }
  throw new ImageKitError('Falha de comunicação com o ImageKit após três tentativas.');
}
