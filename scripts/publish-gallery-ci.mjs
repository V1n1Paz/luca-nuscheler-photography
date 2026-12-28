import { createHash } from 'node:crypto'
import { appendFile, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { syncGallery } from './gallery-sync.ts'
import { ImageKitError } from './imagekit-api.ts'

function printReview(review) {
  const counts = Object.entries(review.byCategory).map(([category, count]) => `${category} ${count}`)
  console.log('Categorias - ' + counts.join(' · '))
  console.log('Somente em Todas - ' + review.uncategorized)
  const warnings = [
    [review.unprotected, 'originais sem proteção'],
    [review.outsideFolder, 'arquivos fora da pasta direta'],
    [review.unpublished, 'imagens não publicadas'],
    [review.unsupported, 'nomes ou extensões incompatíveis'],
    [review.unknownTags, 'tags desconhecidas'],
    [review.rejectedFields.photoTitle, 'títulos descartados'],
    [review.rejectedFields.photoDescription, 'descrições descartadas'],
    [review.rejectedFields.photoLocation, 'locais descartados'],
    [review.rejectedFields.photoDate, 'datas inválidas'],
  ]
  for (const [count, message] of warnings) {
    if (count) console.warn(`[REVISAR] ${count} - ${message}.`)
  }
}

async function readDigest(path) {
  try {
    const value = (await readFile(path, 'utf8')).trim()
    if (!/^[a-f0-9]{64}$/.test(value)) throw new ImageKitError('Resumo publicado inválido.')
    return value
  } catch (error) {
    if (error?.code === 'ENOENT') return undefined
    throw error
  }
}

async function main() {
  const { GITHUB_ACTIONS, GITHUB_OUTPUT, RUNNER_TEMP, IMAGEKIT_PRIVATE_KEY } = process.env
  if (GITHUB_ACTIONS !== 'true' || !GITHUB_OUTPUT || !RUNNER_TEMP) {
    throw new ImageKitError('Este script só pode ser executado no GitHub Actions.')
  }
  if (!IMAGEKIT_PRIVATE_KEY?.trim()) {
    throw new ImageKitError('Configure IMAGEKIT_PRIVATE_KEY no ambiente imagekit do GitHub.')
  }

  const catalogPath = join(RUNNER_TEMP, 'gallery.json')
  const digestPath = join(RUNNER_TEMP, 'gallery-published.sha256')
  const result = await syncGallery(IMAGEKIT_PRIVATE_KEY.trim(), catalogPath)
  const content = await readFile(catalogPath)
  const digest = createHash('sha256').update(content).digest('hex')
  const previous = await readDigest(digestPath)
  const force = process.env.GITHUB_EVENT_NAME !== 'schedule'
  const changed = force || previous !== digest

  await appendFile(GITHUB_OUTPUT, `changed=${changed}\ndigest=${digest}\n`)
  console.log(`[OK] /portfolio/public/ - ${result.included} incluídas, ${result.ignored} ignoradas.`)
  console.log(force
    ? 'Publicação solicitada pelo evento atual.'
    : `Comparação com o último deploy - ${changed ? 'alterado' : 'sem alterações'}.`)
  printReview(result.review)
}

main().catch(error => {
  console.error('[ERRO]', error instanceof ImageKitError ? error.message : 'Falha ao gerar o catálogo para publicação.')
  process.exitCode = 1
})
