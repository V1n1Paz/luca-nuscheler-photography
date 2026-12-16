// Diagnóstico local das amostras. Não aceita chaves ou URLs pela linha de comando.
const widths = [400, 640, 800, 1200, 1600, 2048]
const maxBytes = 8_000_000

function deliveryUrl({ url, filePath }) {
  const source = new URL(url)
  const [, account, ...parts] = source.pathname.split('/')
  if (source.origin !== 'https://ik.imagekit.io' || source.username || source.password ||
      (source.search && !/^\?updatedAt=\d+$/.test(source.search)) ||
      source.hash || !/^[\w-]+$/.test(account) ||
      !/^\/portfolio\/preparation\/[^/\\?#%]+$/.test(filePath) ||
      decodeURIComponent('/' + parts.join('/')) !== filePath) {
    throw new Error('URL de teste incompatível')
  }
  return transform => new URL('/' + account + (transform ? '/tr:' + transform : '') +
    '/' + parts.join('/'), source.origin)
}

// As requisições de entrega não recebem Authorization, cookies ou redirecionamentos.
async function request(url, etag) {
  const headers = { Accept: 'image/webp,image/jpeg,image/png' }
  if (etag) headers['If-None-Match'] = etag
  const response = await fetch(url, {
    headers, redirect: 'error', credentials: 'omit', signal: AbortSignal.timeout(20000),
  })
  if (response.status === 429) {
    await response.body?.cancel()
    throw new Error('429')
  }
  return response
}

async function readImage(response) {
  const chunks = []
  let size = 0
  for await (const chunk of response.body) {
    size += chunk.length
    if (size > maxBytes) throw new Error('Limite de tamanho')
    chunks.push(chunk)
  }
  return Buffer.concat(chunks, size)
}

// Lê dimensões nos cabeçalhos, sem decodificar a foto ou persistir seus bytes.
function dimensions(data, mime) {
  if (mime === 'image/png' && data.readBigUInt64BE(0) === 0x89504e470d0a1a0an &&
      data.toString('ascii', 12, 16) === 'IHDR') {
    return [data.readUInt32BE(16), data.readUInt32BE(20)]
  }
  if (mime === 'image/webp' && data.toString('ascii', 0, 4) === 'RIFF' &&
      data.toString('ascii', 8, 12) === 'WEBP') {
    switch (data.toString('ascii', 12, 16)) {
      case 'VP8X': return [1 + data.readUIntLE(24, 3), 1 + data.readUIntLE(27, 3)]
      case 'VP8L': {
        const bits = data.readUInt32LE(21)
        return [1 + (bits & 0x3fff), 1 + ((bits >>> 14) & 0x3fff)]
      }
      case 'VP8 ': return [data.readUInt16LE(26) & 0x3fff, data.readUInt16LE(28) & 0x3fff]
    }
  }
  if (mime === 'image/jpeg' && data.readUInt16BE(0) === 0xffd8) {
    let pos = 2
    while (data[pos] === 0xff) {
      while (data[pos] === 0xff) pos++
      const marker = data[pos++]
      const length = data.readUInt16BE(pos)
      if (length < 2 || pos + length > data.length || marker === 0xda) break
      if ([0xc0, 0xc1, 0xc2].includes(marker) && length >= 8) {
        return [data.readUInt16BE(pos + 5), data.readUInt16BE(pos + 3)]
      }
      pos += length
    }
  }
  throw new Error('Formato não reconhecido')
}

async function probe(url, label, expected) {
  const response = await request(url)
  await response.body?.cancel()
  const ok = expected.includes(response.status)
  const image = response.headers.get('content-type')?.startsWith('image/')
  const result = ok ? 'bloqueado' : response.ok && image ? 'imagem acessível' : 'inconclusivo'
  console.log(label, 'HTTP', response.status, result)
  return ok
}

async function measure(url, original, width) {
  const response = await request(url)
  const headers = response.headers
  const mime = headers.get('content-type')?.split(';')[0]
  if (response.status !== 200 || !['image/jpeg', 'image/png', 'image/webp'].includes(mime)) {
    await response.body?.cancel()
    console.log('gallery_' + width, 'HTTP', response.status, 'imagem indisponível ou formato inesperado')
    return false
  }
  const data = await readImage(response)
  const [w, h] = dimensions(data, mime)
  const correctSize = w === Math.min(width, original.width) && h > 0 &&
    Math.abs(h - w * original.height / original.width) <= 1
  // Triagem de contêineres comuns. Não comprova a remoção de toda informação privada.
  const metadata = ['Exif\0\0', 'EXIF', 'eXIf', 'XMP ', 'xmpmeta', 'Photoshop 3.0']
    .some(marker => data.includes(marker))
  const cache = headers.get('cache-control') ?? ''
  const ttl = cache.match(/(?:^|,)\s*max-age=(\d+)/i)?.[1]
  const etag = headers.get('etag')
  const cacheable = Number(ttl) > 0 && !/\bno-(store|cache)\b/i.test(cache)
  console.log('gallery_' + width, w + 'x' + h, mime, (data.length / 1000).toFixed(1) + ' kB',
    'max-age=' + (ttl ?? '?'), 'ETag=' + (etag ? 'sim' : 'não'),
    cacheable && etag ? 'cache OK' : 'REVISAR cache',
    correctSize ? 'dimensões OK' : 'REVISAR dimensões',
    metadata ? 'REVISAR metadados' : 'sem marcadores detectados')
  if (width === widths[0] && etag) {
    const repeat = await request(url, etag)
    await repeat.body?.cancel()
    console.log('Revalidação de gallery_400 com ETag: HTTP', repeat.status)
    if (repeat.status !== 304) return false
  }
  return correctSize && !metadata && cacheable && Boolean(etag)
}

export async function checkDelivery(samples) {
  let ok = true
  let step = 'validação das URLs de teste'
  try {
    const urls = samples.map(deliveryUrl)
    for (const [i, url] of urls.entries()) {
      const sample = samples[i]
      const label = samples.length === 1 ? 'teste privado' : i === 0 ? 'com dados' : 'sem dados'
      console.log('\nFoto', i + 1, label, '— privada:', sample.isPrivateFile ?? 'não informado',
        '— dimensões da API', sample.width + 'x' + sample.height)
      for (const width of widths) {
        step = 'gallery_' + width
        if (!await measure(url('n-gallery_' + width), sample, width)) ok = false
      }
      step = 'transformação sem nome'
      if (!await probe(url('w-401'), 'Transformação sem nome:', [400, 401, 403])) ok = false
      step = 'solicitação do original'
      if (!await probe(url('orig-true'), 'Solicitação do original:', [400, 401, 403])) ok = false
      // A URL base pode servir uma cópia otimizada, mesmo sem transformação explícita.
      step = 'URL base'
      if (!await probe(url(), 'URL base sem transformação:', [401, 403])) ok = false
    }
  } catch (error) {
    console.error('Teste interrompido em', step)
    console.error(error.message === '429' ? 'HTTP 429. Aguarde antes de repetir.' :
      'Verifique endpoint, conexão, formato e limite de 8 MB por variante.')
    return false
  }
  console.log(ok ? '[OK] Variantes e bloqueios observados nas amostras selecionadas.' :
    '[REVISAR] Confira os resultados de entrega antes de publicar.')
  return ok
}
