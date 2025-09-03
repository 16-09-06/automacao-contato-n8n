// Espera o formulário ser enviado
document.getElementById('contact-form').addEventListener('submit', function(event) {
    
    // Impede o comportamento padrão do formulário (que é recarregar a página)
    event.preventDefault();

    // ** COLE A SUA URL DE PRODUÇÃO DO N8N AQUI **
    const webhookUrl = 'https://kayklima.app.n8n.cloud/webhook/7e4a6ecd-62c6-4062-97da-f5af704d0b83';

    // Pega os dados dos campos do formulário
    const formData = {
        nome: document.getElementById('nome').value,
        email: document.getElementById('email').value,
        mensagem: document.getElementById('mensagem').value
    };

    // Opções para a requisição
    const options = {
        method: 'POST',
        body: JSON.stringify(formData), // Converte os dados para o formato JSON
        headers: {
            'Content-Type': 'application/json'
        }
    };

    const statusMessage = document.getElementById('status-message');
    statusMessage.textContent = 'Enviando...';

    // Envia os dados para o webhook do n8n
    fetch(webhookUrl, options)
        .then(response => {
            if (response.ok) {
                statusMessage.textContent = 'Mensagem enviada com sucesso!';
                document.getElementById('contact-form').reset(); // Limpa o formulário
            } else {
                statusMessage.textContent = 'Ocorreu um erro ao enviar a mensagem.';
            }
        })
        .catch(error => {
            console.error('Erro:', error);
            statusMessage.textContent = 'Ocorreu um erro ao enviar a mensagem.';
        });
});