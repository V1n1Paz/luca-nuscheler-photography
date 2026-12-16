# Como cuidar das galerias no ImageKit

Use a **Media Library** para organizar as fotografias do portfólio. A seleção da página inicial é independente.

**Durante os testes**, as alterações ficam salvas no ImageKit. A equipe atualiza a prévia local. A publicação automática no site ainda está desligada.

## Adicionar uma fotografia

1. **Prepare uma cópia para a web.** Guarde o original em seu próprio arquivo. Use JPG, JPEG, PNG ou WebP. Confira se a imagem está na orientação correta e remova informações sensíveis, como coordenadas de ninhos e locais de espécies ameaçadas.
2. **Escolha um nome público e único.** Por exemplo, `010-tucano-em-voo.jpg`. Comece com uma letra ou número. Prefira letras minúsculas, números e hífens. A galeria ordena as fotos pelo nome do arquivo. Use números com a mesma quantidade de dígitos para definir a sequência, como `010`, `020` e `030`.
3. **Envie a cópia para `/portfolio/preparation/`.** Confira se a opção de arquivo privado está ligada. Se o nome já existir, use outro nome para evitar substituir uma foto por engano.
4. **Abra a foto e preencha as tags e os campos desejados.** Salve e confira a ficha da imagem.
5. **Mova a foto aprovada para `/portfolio/public/`.** Mantenha o arquivo privado e publicado no ImageKit. Coloque a foto diretamente nessa pasta, sem subpastas. Cada foto colocada ali pode entrar em **Todas**, mesmo sem tags.

O arquivo privado protege o acesso direto ao original. As [versões com transformações nomeadas](https://imagekit.io/docs/media-delivery-basic-security) podem ser vistas por quem tiver o endereço. A pasta de preparação apenas separa a seleção. Use a conta do portfólio somente para imagens que possam ser exibidas publicamente.

## Escolher as categorias

Na seção [Tags](https://imagekit.io/docs/dam/tagging-media-assets), adicione as palavras da segunda coluna como tags manuais separadas. Uma foto pode participar de várias categorias sem ser enviada novamente.

| Categoria | Tag |
| --- | --- |
| Aves | `birds` |
| Mamíferos | `mammals` |
| Paisagens | `landscapes` |
| Flora | `flora` |
| Macro | `macro` |
| Aéreas | `aerials` |

Por exemplo, adicione `flora` e `macro` a uma foto de uma orquídea em detalhe. Ela aparecerá em **Todas**, **Flora** e **Macro**. Para deixar a foto apenas em **Todas**, remova as tags de categoria. Remover as tags não retira a foto da galeria.

## Preencher a ficha

Use os [campos personalizados](https://imagekit.io/docs/dam/custom-metadata) em **Custom metadata**. Todos são opcionais. Deixe em branco o que não desejar exibir.

| Campo | O que preencher | Onde aparece |
| --- | --- | --- |
| Título | Nome ou assunto da foto, até 120 caracteres | Miniatura e ampliação |
| Descrição | Contexto da cena, até 1.500 caracteres | Ampliação |
| Local | Região ou país, até 160 caracteres | Miniatura e ampliação |
| Data | Selecione a data da fotografia no calendário | Ampliação |

O texto é exibido como foi escrito. Campos que ultrapassam o limite ficam ocultos. Para corrigir ou remover uma informação, edite ou limpe o campo e salve. A imagem pode permanecer como está.

## Substituir ou retirar uma foto

- **Substituir** — prepare a nova cópia com um nome diferente, como `010-tucano-em-voo-v2.jpg`. Reaplique as tags e os campos que deseja manter. Confira a nova cópia, mova a anterior para preparação e coloque a nova na pasta pública.
- **Retirar da seleção** — mova a foto de volta para `/portfolio/preparation/`. Confira a próxima atualização da galeria antes de decidir se quer excluir o arquivo do ImageKit.
- **Retirada urgente** — avise a equipe para atualizar a galeria e revisar os [endereços em cache](https://imagekit.io/docs/cdn-caching-and-purging). Cópias já baixadas podem continuar disponíveis.

## Se algo não aparecer

| Sintoma | O que conferir |
| --- | --- |
| A foto não aparece em Todas | Pasta exata, nome, formato, opção privada e estado publicado. Confira se a prévia já foi atualizada. |
| A foto só aparece em Todas | Confira as tags manuais. Use `birds` em vez de `aves`, por exemplo. |
| Falta uma legenda | Confira os campos personalizados e os limites. Em um computador, passe o ponteiro sobre a miniatura ou abra a foto. |
| A foto antiga continua visível | Confira se a nova cópia tem nome próprio e se a atualização já ocorreu. |

Mantenha a autenticação em dois fatores ativa. O trabalho no painel dispensa chaves de API. Se notar alterações desconhecidas, avise a equipe responsável pelo acesso à conta.
