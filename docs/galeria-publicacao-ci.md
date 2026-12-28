# Publicação automática da galeria

O workflow `Atualizar catálogo do ImageKit` consulta a pasta `/portfolio/public/` no ImageKit, gera um catálogo validado e publica uma nova versão na Cloudflare quando necessário.

## Configuração no GitHub

Mantenha a variável de repositório `GALLERY_CHECK_ENABLED` com o valor `true` para habilitar o agendamento de hora em hora.

Crie também a variável pública `VITE_IMAGEKIT_ID` com o identificador do endpoint do ImageKit. Esse valor entra no JavaScript público e não é uma chave de API.

Crie o ambiente `cloudflare-production`, restrinja-o à branch `main` e cadastre nele:

- `CLOUDFLARE_API_TOKEN` como segredo
- `CLOUDFLARE_ACCOUNT_ID` como variável

O token deve ter a função `Workers Editor` somente para o Worker `luca-nuscheler-photography`. Ele não precisa de permissões de DNS ou de outros produtos da conta.

## Comportamento

- O agendamento consulta o ImageKit a cada hora.
- Uma execução manual publica o catálogo atual.
- Um push na `main` publica alterações de código e configuração.
- Uma execução agendada sem mudança termina sem novo deploy.
- O SHA do último catálogo só é guardado depois de um deploy concluído.
- Se o deploy falhar, a próxima execução tenta novamente.

O catálogo continua fora do Git. O workflow envia apenas um artefato temporário entre os jobs e guarda somente o SHA-256 do último deploy no cache do GitHub Actions.
