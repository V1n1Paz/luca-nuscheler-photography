import { appendFile } from 'node:fs/promises'
import { join } from 'node:path'
import { checkGalleryDigest } from './gallery-sync.ts'
import { ImageKitError } from './imagekit-api.ts'

async function main() {
  const { GITHUB_ACTIONS, GITHUB_OUTPUT, RUNNER_TEMP, IMAGEKIT_PRIVATE_KEY } = process.env
  if (GITHUB_ACTIONS !== 'true' || !GITHUB_OUTPUT || !RUNNER_TEMP) {
    throw new ImageKitError('Use node scripts/sync-gallery.mjs --dry-run para testar localmente.')
  }
  if (!IMAGEKIT_PRIVATE_KEY?.trim()) {
    throw new ImageKitError('Configure IMAGEKIT_PRIVATE_KEY no ambiente imagekit do GitHub.')
  }

  const { initial, changed } = await checkGalleryDigest(
    IMAGEKIT_PRIVATE_KEY.trim(), join(RUNNER_TEMP, 'gallery.sha256'),
  )
  await appendFile(GITHUB_OUTPUT, 'changed=' + changed + '\n')
  if (initial) console.log('Referência inicial criada. Nenhuma publicação.')
  else if (changed) console.log('Mudança confirmada no catálogo. Nenhuma publicação.')
  else console.log('Catálogo sem alterações.')
}

main().catch(error => {
  console.error(error instanceof ImageKitError ? error.message : 'Falha ao verificar o catálogo no CI.')
  process.exitCode = 1
})
