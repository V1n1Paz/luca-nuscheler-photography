# Verificação do catálogo do ImageKit

A publicação está desativada. Os workflows não alteram o repositório, o site nem a conta do ImageKit. Não há upload do catálogo como artefato.

## O que roda no GitHub

- **Testes da galeria** executa os testes com respostas simuladas em pushes e pull requests para `dev` e `main`. Dispensa chave e instalação das dependências do site.
- **Verificar catálogo do ImageKit** consulta somente `/portfolio/public/` na `main`. A execução manual independe do agendamento. O job agendado fica desativado enquanto a variável `GALLERY_CHECK_ENABLED` estiver ausente ou diferente de `true`.

Os dois workflows usam o runner Linux padrão e Node.js 24. O [GitHub inclui os runners padrão para repositórios públicos](https://docs.github.com/en/billing/concepts/product-billing/github-actions). Revise a cobrança se mudar a visibilidade ou o tipo de runner.

## Primeira verificação real

1. Revise e integre à `main` os workflows, os scripts, os testes e os módulos de galeria que eles importam. Mantenha `public/gallery.json` fora do Git. A execução manual requer que o workflow esteja na [branch padrão](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow).
2. Em **Settings → Environments**, crie o ambiente `imagekit`. Em **Deployment branches and tags**, use **Selected branches and tags** e crie uma regra do tipo **Branch** para `main`. Restrinja alterações da `main` a pessoas de confiança, pois o código dessa branch recebe a chave na etapa de consulta.
3. Em **Environment secrets** desse ambiente, cadastre `IMAGEKIT_PRIVATE_KEY` com a chave privada restrita à leitura de mídia. Não coloque a chave em variáveis públicas, no código, em argumentos de terminal ou em nomes com prefixo `VITE_`. O workflow [usa o ambiente sem criar um deployment](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#jobsjob_idenvironment).
4. Em **Actions → Verificar catálogo do ImageKit → Run workflow**, selecione `main`. A primeira execução confirmada informa que criou a referência inicial. Repita sem editar as fotos para conferir a mensagem “Catálogo sem alterações”.
5. Para testar uma mudança, edite um campo editorial de uma foto de teste no ImageKit e repita a execução. A mensagem deve indicar uma mudança confirmada. Restaure o campo e repita para confirmar a reversão.

## Agendamento opcional

Em **Settings → Secrets and variables → Actions → Variables**, crie a **variável do repositório** `GALLERY_CHECK_ENABLED` com valor `true` para verificar uma vez por hora, no minuto 17. Remova a variável ou mude o valor para `false` para pausar. Isso não ativa publicação.

O [agendamento do GitHub](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule) pode atrasar ou perder execuções. Em repositórios públicos, 60 dias sem atividade desativam workflows agendados. Confira a aba **Actions** se as verificações pararem.

## Referência e falhas

O script calcula o SHA-256 dos mesmos bytes que a sincronização local gravaria. Ele faz uma leitura paginada quando o conteúdo é idêntico e confirma mudanças com uma segunda leitura. Só o resumo de 64 caracteres vai para o [cache do GitHub Actions](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching). O cache de repositórios públicos pode ser lido por terceiros. Os logs indicam se houve mudança, sem listar fotografias ou metadados.

- Se o cache expirar, a próxima execução cria uma nova referência. Se estiver corrompido, remova as entradas com prefixo `gallery-sha256-v1-` em **Actions → Caches** e repita.
- Em caso de erro da API ou divergência entre as leituras, nenhuma nova referência é salva. Confira a permissão da chave para HTTP 401 ou 403 e aguarde antes de repetir em caso de HTTP 429.
- O resumo indica o último conteúdo verificado. Quando a hospedagem for escolhida, a publicação deverá registrar separadamente o último catálogo entregue com sucesso, para permitir nova tentativa após falhas.

## Comandos locais

Use Node.js 22.20 ou 24. A consulta local pede a chave com entrada oculta se ela não estiver no ambiente.

```sh
node --test tests/gallery.test.ts tests/gallery-sync.test.ts
node scripts/sync-gallery.mjs --dry-run
node scripts/sync-gallery.mjs
```

Apenas o último comando grava `public/gallery.json`. O Vite copia arquivos de `public/` para o build. Considere o conteúdo do catálogo público ao compartilhar um build local.
