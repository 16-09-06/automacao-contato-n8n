# Sistema de Automação de Contatos com n8n

Este é um projeto de automação que captura dados de um formulário de contato em um site, os armazena em uma planilha do Google Sheets e envia uma notificação em tempo real via Telegram.

Este projeto foi desenvolvido como parte do meu Projeto Integrador, com o objetivo de aplicar conceitos de integração de sistemas, APIs e automação de processos.

*(Dica: Coloque aqui um GIF ou um print da tela do seu projeto funcionando!)*

## 🚀 Funcionalidades

-   **Captura de Dados:** Um formulário web simples (HTML/JS) envia os dados do usuário.
-   **Orquestração:** O n8n recebe os dados via Webhook e gerencia todo o fluxo.
-   **Armazenamento:** Cada novo envio é salvo como uma nova linha em uma planilha do Google Sheets.
-   **Notificação:** Uma mensagem formatada é enviada instantaneamente para um chat do Telegram.

## 🛠️ Tecnologias Utilizadas

-   **Automação:** [n8n](https://n8n.io/)
-   **Frontend:** HTML5, CSS3, JavaScript (com Fetch API)
-   **Integrações:**
    -   Webhooks
    -   Google Sheets API
    -   Telegram API
-   **Ambiente de Teste Local:** Visual Studio Code com a extensão Live Server.

## ⚙️ Como Utilizar

Para replicar este projeto, siga os passos:

1.  **n8n:**
    -   Importe o arquivo `workflow.json` para a sua instância do n8n.
    -   Configure as credenciais para os nós de Google Sheets e Telegram.
    -   Ative o fluxo de trabalho para gerar a `Production URL` do Webhook.

2.  **Google Sheets:**
    -   Crie uma planilha com as colunas: `Nome`, `Email`, `Mensagem`.

3.  **Frontend:**
    -   Abra a pasta `frontend/`.
    -   Edite o arquivo `script.js` e substitua o placeholder `SUA_PRODUCTION_URL_AQUI` pela sua URL de produção do Webhook.
    -   Use a extensão "Live Server" no VS Code para rodar o arquivo `index.html` em um servidor local.

## 🎥 Vídeo no LinkedIn

Você pode ver uma demonstração deste projeto em ação no meu LinkedIn:
[*(Cole aqui o link do seu post no LinkedIn)*](https://www.linkedin.com/posts/kayk-lima-98279b2b4_n8n-automacao-api-activity-7369018314209030144-TRmd?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEuUPLIBg8gBjZxm42-UZuZKtWqblpkfyP8)