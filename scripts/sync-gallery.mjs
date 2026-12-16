import { fileURLToPath } from 'node:url'
import { categories } from '../src/data/categories.ts'
import { galleryFolder } from '../src/data/gallery.ts'
import { syncGallery } from './gallery-sync.ts'
import { ImageKitError, readKey } from './imagekit-api.ts'

function printReview(review) {
  const counts = categories.map(({ slug, title }) => title + ' ' + review.byCategory[slug])
  console.log('Categorias — ' + counts.join(' · '))
  console.log('Somente em Todas — ' + review.uncategorized)
  const fields = review.rejectedFields
  const warnings = [
    [review.unprotected, 'Originais sem proteção, excluídos do catálogo. Confira a opção Private no ImageKit.'],
    [review.outsideFolder, 'Arquivos fora da pasta direta da galeria.'],
    [review.unpublished, 'Imagens não publicadas no ImageKit.'],
    [review.unsupported, 'Imagens com nome ou extensão incompatível.'],
    [review.unknownTags, 'Fotos com alguma tag não reconhecida. Confira a grafia das categorias.'],
    [fields.photoTitle, 'Títulos descartados. Limite de 120 caracteres.'],
    [fields.photoDescription, 'Descrições descartadas. Limite de 1500 caracteres.'],
    [fields.photoLocation, 'Locais descartados. Limite de 160 caracteres.'],
    [fields.photoDate, 'Datas inválidas descartadas.'],
  ]
  for (const [count, message] of warnings) {
    if (count) console.warn('[REVISAR] ' + count + ' — ' + message)
  }
}

async function main() {
  const args = process.argv.slice(2)
  if (args.length > 1 || (args.length === 1 && args[0] !== '--dry-run')) {
    throw new ImageKitError('Uso: node scripts/sync-gallery.mjs [--dry-run]')
  }

  const dryRun = args.length === 1
  const destination = fileURLToPath(new URL('../public/gallery.json', import.meta.url))
  const key = process.env.IMAGEKIT_PRIVATE_KEY?.trim() || await readKey()
  const result = await syncGallery(key, destination, dryRun)
  console.log('[OK] ' + galleryFolder + ' — ' + result.included + ' incluídas, ' + result.ignored + ' ignoradas.')
  console.log('Comparação local — ' + result.added + ' novas, ' + result.updated + ' alteradas, ' + result.removed + ' removidas.')
  printReview(result.review)
  if (!result.changed) console.log('Catálogo sem alterações.')
  else if (dryRun) console.log('Simulação concluída. Nenhum arquivo gravado.')
  else console.log('Catálogo atualizado em public/gallery.json.')
}

main().catch(error => {
  console.error('[ERRO]', error instanceof ImageKitError ? error.message :
    'Confira o formato do catálogo local e as permissões de leitura e gravação em public/.')
  process.exitCode = 1
})
