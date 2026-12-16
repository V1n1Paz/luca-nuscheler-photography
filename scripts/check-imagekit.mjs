// --cdn testa o par editorial. --cdn-private testa apenas a amostra privada indicada.
import { getList, ImageKitError, readKey } from './imagekit-api.ts'

const fields = {
  photoTitle: 'Text',
  photoDescription: 'Textarea',
  photoLocation: 'Text',
  photoDate: 'Date',
}
const folder = '/portfolio/preparation/'
const tags = ['birds', 'mammals', 'landscapes', 'flora', 'macro', 'aerials']

function check(ok, message) {
  console.log(ok ? '[OK]' : '[PENDENTE]', message)
  if (!ok) process.exitCode = 1
}

async function main() {
  const args = process.argv.slice(2)
  const [mode] = args
  if (args.length && (args.length !== 1 || !['--cdn', '--cdn-private'].includes(mode))) {
    console.error('Uso: node scripts/check-imagekit.mjs [--cdn | --cdn-private]')
    process.exitCode = 1
    return
  }
  const key = await readKey()
  if (!key || key.startsWith('public_') || /[\s:]/.test(key)) {
    console.error('Use um terminal interativo e uma chave privada restrita. Nenhuma consulta enviada.')
    process.exitCode = 1
    return
  }

  const params = new URLSearchParams({ path: folder, type: 'file', fileType: 'image', limit: '100' })
  if (mode !== '--cdn-private') {
    const definitions = await getList('customMetadataFields', key)
    for (const [name, type] of Object.entries(fields)) {
      const field = definitions.find(item => item?.name === name && !item.isArchived)
      const schema = field?.schema
      check(schema?.type === type && !schema.isValueRequired && !schema.readOnly &&
        schema.defaultValue == null, name + ' (' + type + ', opcional, editável, sem padrão)')
    }
  }
  const files = await getList('files', key, params)
  const samples = files.filter(file =>
    file?.type === 'file' && file.fileType === 'image' &&
    file.name && file.filePath === folder + file.name &&
    !/[\\/]/.test(file.name) && file.width > 0 && file.height > 0)
  if (mode === '--cdn-private') {
    // A tag só seleciona a amostra. É a propriedade do arquivo que confirma a privacidade.
    const selected = samples.filter(file => Array.isArray(file.tags) && file.tags.includes('teste-privado'))
    check(selected.length === 1, 'Uma única imagem com a tag teste-privado na primeira página de ' + folder)
    if (selected.length !== 1) return
    check(selected[0].isPrivateFile === true, 'A API confirmou isPrivateFile=true no upload de teste')
    if (selected[0].isPrivateFile !== true) return
    await testDelivery(selected)
    return
  }
  const distinctFiles = new Set(samples.map(file => file.filePath))
  check(distinctFiles.size >= 2, 'Duas imagens distintas com dimensões na primeira página de ' + folder)
  if (!distinctFiles.size) return

  const complete = samples.filter(file => {
    const data = file.customMetadata
    return Object.keys(fields).every(name => typeof data?.[name] === 'string' && data[name].trim()) &&
      /^\d{4}-\d{2}-\d{2}(T|$)/.test(data.photoDate) && Number.isFinite(Date.parse(data.photoDate))
  })
  check(complete.length > 0, 'Imagem com os quatro campos preenchidos e data ISO na listagem')
  const tagged = complete.filter(file =>
    Array.isArray(file.tags) && tags.every(tag => file.tags.includes(tag)))
  check(tagged.length > 0, 'As seis tags manuais na mesma imagem com os quatro campos')
  const blank = samples.find(file => {
    const data = file.customMetadata
    if (data != null && (typeof data !== 'object' || Array.isArray(data))) return false
    const noTags = file.tags == null || (Array.isArray(file.tags) && file.tags.length === 0)
    return noTags && !complete.some(other => other.filePath === file.filePath) &&
      Object.keys(fields).every(name => {
        const value = data?.[name]
        return value == null || (typeof value === 'string' && !value.trim())
      })
  })
  check(blank, 'Outra imagem sem tags manuais e sem os quatro campos editoriais preenchidos')
  console.log('Confirme no painel o plano, a autenticação multifator e as permissões da chave.')
  if (mode === '--cdn' && !process.exitCode) await testDelivery([tagged[0], blank])
}

async function testDelivery(files) {
  const { checkDelivery } = await import('./check-imagekit-cdn.mjs')
  const samples = files.map(({ url, filePath, width, height, isPrivateFile }) =>
    ({ url, filePath, width, height, isPrivateFile }))
  if (!await checkDelivery(samples)) process.exitCode = 1
}

main().catch(error => {
  console.error(error instanceof ImageKitError ? error.message :
    'Não foi possível concluir a verificação. Confira a conexão e o formato das respostas.')
  process.exitCode = 1
})
