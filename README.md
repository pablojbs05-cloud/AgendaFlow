# AgendaFlow 0.3
Uso imediato: abra `app/index.html` no navegador (funciona offline).

## Instalador para Windows
1. Envie esta pasta (incluindo `.github`) a um repositório no GitHub.
2. Em Actions, execute "Instalador Windows" e baixe o artefato `instalador`; ou envie uma tag `v0.3.0` para publicar em Releases.
3. Execute o `.exe`. Sem assinatura digital, o SmartScreen pode avisar.

Atualização: instale a versão nova por cima e faça backup antes. Os dados do navegador não passam sozinhos para o app instalado: use backup e restauração.

## Testes
`npm install --no-save jsdom@26.1.0 && node test/app.test.mjs`

## Limites desta versão
Sem React, Rust de negócio e SQLite (dados no armazenamento local). Lembretes só com o app aberto. Editar evento recorrente altera a série toda. Campos de data e hora dos formulários seguem o formato do sistema. CSV é só exportação; para importar, use o backup JSON. Licença MIT.
