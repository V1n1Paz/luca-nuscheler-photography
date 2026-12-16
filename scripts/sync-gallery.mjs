import { fileURLToPath } from 'node:url'
import { galleryFolder } from '../src/data/gallery.ts'
import { syncGallery } from './gallery-sync.ts'
import { ImageKitError, readKey } from './imagekit-api.ts'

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
  if (!result.changed) console.log('Catálogo sem alterações.')
  else if (dryRun) console.log('Simulação concluída. Nenhum arquivo gravado.')
  else console.log('Catálogo atualizado em public/gallery.json.')
}

main().catch(error => {
  console.error('[ERRO]', error instanceof ImageKitError ? error.message :
    'Confira o formato do catálogo local e as permissões de leitura e gravação em public/.')
  process.exitCode = 1
})
