# Verificação e publicação do catálogo do ImageKit

O workflow gera o catálogo em ambiente temporário e publica somente quando há alteração ou quando uma execução manual é solicitada. O catálogo continua fora do Git e a chave do ImageKit permanece no ambiente protegido.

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

Em **Settings → Secrets and variables → Actions → Variables**, mantenha a **variável do repositório** `GALLERY_CHECK_ENABLED` com valor `true` para consultar e publicar alterações uma vez por hora, no minuto 17. Remova a variável ou mude o valor para `false` para pausar o agendamento. Uma execução manual continua disponível.

Crie também a variável pública `VITE_IMAGEKIT_ID` com o identificador do endpoint do ImageKit. No ambiente `cloudflare-production`, restrito à branch `main`, cadastre `CLOUDFLARE_API_TOKEN` como segredo e `CLOUDFLARE_ACCOUNT_ID` como variável. O token deve ter `Workers Editor` somente para o Worker `luca-nuscheler-photography`.

O [agendamento do GitHub](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule) pode atrasar ou perder execuções. Em repositórios públicos, 60 dias sem atividade desativam workflows agendados. Confira a aba **Actions** se as verificações pararem.

## Referência e falhas

O script calcula o SHA-256 dos mesmos bytes que a sincronização local gravaria. Ele faz uma leitura paginada quando o conteúdo é idêntico e confirma mudanças com uma segunda leitura. Só o resumo de 64 caracteres vai para o [cache do GitHub Actions](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching). O cache de repositórios públicos pode ser lido por terceiros. Os logs indicam se houve mudança, sem listar fotografias ou metadados.

- Se o cache expirar, a próxima execução cria uma nova referência. Se estiver corrompido, remova as entradas com prefixo `gallery-sha256-v1-` em **Actions → Caches** e repita.
- Em caso de erro da API ou divergência entre as leituras, nenhuma nova referência é salva. Confira a permissão da chave para HTTP 401 ou 403 e aguarde antes de repetir em caso de HTTP 429.
- O resumo persistido indica o último catálogo entregue com sucesso. Se a publicação falhar, o resumo não é atualizado e a próxima execução tenta novamente.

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

A revisão usa as mesmas consultas da sincronização e não acrescenta requisições à CDN. Os avisos ficam no terminal local e nos logs do workflow. O GitHub Actions envia o catálogo somente entre os jobs da mesma execução e guarda apenas o SHA-256 do último deploy.

## Galeria no frontend

1. No painel do ImageKit, abra **URL endpoints** e copie apenas o identificador que aparece após `https://ik.imagekit.io/`.
2. Na raiz do projeto, crie `.env.local` com `VITE_IMAGEKIT_ID=seu_identificador`. Esse valor é público e entra no JavaScript do site. Nunca use uma chave de API nessa variável.
3. Gere o catálogo com `node scripts/sync-gallery.mjs`. Inicie ou reinicie o Vite com `pnpm dev` e abra `/gallery`.

A página inicial mantém as fotos estáticas. A galeria consulta `gallery.json` na base do site e compartilha a leitura em memória por cinco minutos. Depois desse prazo, a próxima entrada em uma galeria revalida o arquivo. As categorias usam as tags locais. Uma foto sem tags fica apenas em **Todas**. O botão para mostrar mais fotos aparece a cada 24 itens, enquanto houver fotos restantes.

As miniaturas usam variantes nomeadas até 1200 px. Ao ampliar, o navegador pode escolher uma variante de até 2048 px. Os campos editoriais ausentes são omitidos. Se o identificador estiver ausente ou inválido, a galeria fica indisponível.

Para ver uma alteração do painel localmente, execute novamente a sincronização e recarregue a página. No GitHub Actions, o catálogo é gerado em ambiente temporário e enviado ao build da Cloudflare. O arquivo local continua sem ser gravado no repositório.

## Segurança e desempenho do build

O Vite [expõe ao navegador as variáveis com prefixo `VITE_`](https://vite.dev/guide/env-and-mode). Para o ImageKit, use somente `VITE_IMAGEKIT_ID`. O projeto recusa nomes de variáveis públicas de chave, token ou segredo do ImageKit e valores com prefixo `private_`. O filtro é uma precaução adicional. Mantenha a chave de leitura no ambiente da verificação do GitHub ou use a entrada oculta no terminal.

Antes de copiar `public/gallery.json`, o build verifica se ele contém apenas o catálogo normalizado e se há indícios de uma chave privada. Um campo extra, uma duplicata ou um registro inválido interrompe a compilação. Confira a origem e gere o JSON novamente. Revise manualmente nomes, legendas e locais antes de publicar. Em um checkout sem ID ou catálogo, o build emite um aviso e a galeria fica indisponível.

O HTML de produção inclui uma [política de segurança de conteúdo](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP) antes dos scripts. Ela permite scripts e consultas do próprio site. Para imagens, mantém os recursos locais, imagens incorporadas, o Unsplash usado nas páginas estáticas e os seis caminhos de transformação da conta configurada em `/portfolio/public/`. O site continua usando Google Fonts e estilos incorporados do styled-components. O servidor de desenvolvimento não injeta essa política.

A política limita o que a página carrega. Quem já tiver a URL de uma variante poderá acessá-la diretamente. Quando a hospedagem for escolhida, revise os cabeçalhos HTTP e as restrições de incorporação em outros sites. Qualquer mudança de domínio da CDN ou origem do catálogo exige rever as permissões.

Na ampliação, o navegador escolhe a variante de acordo com a largura do painel, a altura disponível, a proporção da foto e a densidade da tela. Por exemplo, uma foto vertical de 800 × 1200 em uma tela de 900 px de altura ocupa no máximo 480 px de largura no painel de desktop. A economia efetiva depende da escolha do navegador e do cache.

### Conferência antes da publicação

1. Execute `pnpm test:gallery` e `pnpm build`. Verifique se não há aviso de galeria indisponível. O build local copia o catálogo para `dist/`.
2. Execute `pnpm preview` e abra a página inicial e as galerias. Confira fontes, imagens, filtros e ampliação. No console, verifique se a política bloqueou algum recurso necessário.
3. Na aba de rede, filtre por `gallery.json`. Mudar de categoria durante os primeiros cinco minutos deve reaproveitar a leitura. Depois da expiração, uma resposta parcial ou uma falha na rede deve permitir uma nova tentativa. Restaure a conexão e confirme a recuperação.
4. Filtre por `ik.imagekit.io`. Confira se as miniaturas usam caminhos nomeados até 1200 px e se as variantes maiores só aparecem após abrir uma foto. Não deve haver chamadas do navegador a `api.imagekit.io`.
