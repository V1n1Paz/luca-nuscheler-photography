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

## Entrada do acervo do cliente

As 49 imagens de exemplo do Unsplash ficam fora da migração. Preserve os dados usados pela página inicial. Para cadastrar fotos próprias, siga o [guia do fotógrafo](guia-do-fotografo.md).

1. Antes da primeira publicação, identifique no painel as duas amostras usadas nos testes. Se não fizerem parte da seleção final, mova-as para `/portfolio/preparation/`. Não exclua arquivos automaticamente.
2. Confirme a autoria e a autorização de uso com o fotógrafo. Coloque as fotos aprovadas diretamente em `/portfolio/public/`. Rode `node scripts/sync-gallery.mjs --dry-run`. Confira o total, as remoções previstas e os avisos antes de gerar o catálogo.
3. Uma foto com várias tags entra em várias contagens. **Somente em Todas** conta fotos sem categoria reconhecida. Um aviso de tag desconhecida pode indicar uma tag interna intencional. O relatório omite nomes de arquivos e textos editoriais.
4. Revise imediatamente os arquivos sem proteção do original. O sincronizador os exclui do catálogo, mas não muda as permissões no ImageKit. Corrija no painel os nomes, tags ou campos necessários e repita a simulação.
5. Gere o JSON local e valide a prévia em **Todas**, nas categorias utilizadas e na ampliação. Um catálogo vazio confirmado por duas leituras também é válido. Se a seleção deveria conter imagens, verifique o motivo antes de prosseguir.

A revisão usa as mesmas consultas da sincronização e não acrescenta requisições à CDN. Os avisos ficam no terminal local. O GitHub Actions continua guardando apenas o resumo do conteúdo do catálogo.

## Galeria no frontend

1. No painel do ImageKit, abra **URL endpoints** e copie apenas o identificador que aparece após `https://ik.imagekit.io/`.
2. Na raiz do projeto, crie `.env.local` com `VITE_IMAGEKIT_ID=seu_identificador`. Esse valor é público e entra no JavaScript do site. Nunca use uma chave de API nessa variável.
3. Gere o catálogo com `node scripts/sync-gallery.mjs`. Inicie ou reinicie o Vite com `pnpm dev` e abra `/gallery`.

A página inicial mantém as fotos estáticas. A galeria consulta `gallery.json` na base do site e compartilha a leitura em memória por cinco minutos. Depois desse prazo, a próxima entrada em uma galeria revalida o arquivo. As categorias usam as tags locais. Uma foto sem tags fica apenas em **Todas**. O botão para mostrar mais fotos aparece a cada 24 itens, enquanto houver fotos restantes.

As miniaturas usam variantes nomeadas até 1200 px. Ao ampliar, o navegador pode escolher uma variante de até 2048 px. Os campos editoriais ausentes são omitidos. Se o identificador estiver ausente ou inválido, a galeria fica indisponível.

Para ver uma alteração do painel localmente, execute novamente a sincronização e recarregue a página. A verificação pelo GitHub Actions não atualiza o arquivo local. Antes de publicar, a hospedagem deverá receber o ID público no build e o catálogo gerado.
