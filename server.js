const WebSocket = require('ws');
const http = require('http');
const fs = require('fs');
const path = require('path');

// 1. Configuração do Servidor HTTP para servir o frontend (index.html)
const server = http.createServer((req, res) => {
    if (req.url === '/') {
        fs.readFile(path.join(__dirname, 'index.html'), (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Erro interno do servidor');
                console.error('Erro ao ler index.html:', err);
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        });
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Não Encontrado');
    }
});

const PORT = 8080;
server.listen(PORT, () => {
    console.log(`Servidor HTTP rodando na porta ${PORT}`);
    console.log(`Acesse http://localhost:${PORT} no seu navegador.`);
});

// 2. Configuração do Servidor WebSocket
const wss = new WebSocket.Server({ server });

// Lista de clientes conectados
const clients = new Set();

// Função para broadcast de mensagens para todos os clientes
function broadcast(message) {
    wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(message);
        }
    });
}

wss.on('connection', (ws, req) => {
    // Adiciona o novo cliente à lista
    clients.add(ws);
    const ip = req.socket.remoteAddress;
    console.log(`[LOG] Novo cliente conectado. IP: ${ip}. Total de conexões: ${clients.size}`);

    // 3. Tratamento de mensagens
    ws.on('message', (message) => {
        try {
            const messageString = message.toString();
            const data = JSON.parse(messageString);

            // Validação simples do protocolo de mensagens (RF-03)
            if (data.type === 'message' && data.user && data.text) {
                // Adiciona o timestamp (RF-04)
                data.timestamp = new Date().toISOString();
                const messageWithTimestamp = JSON.stringify(data);

                console.log(`[LOG] Mensagem recebida de ${data.user}: ${data.text}`);
                
                // Broadcast para todos os clientes (RF-03)
                broadcast(messageWithTimestamp);
            } else {
                console.log(`[LOG] Mensagem inválida recebida: ${messageString}`);
            }
        } catch (e) {
            console.error('[LOG] Erro ao processar mensagem:', e);
        }
    });

    // 4. Tratamento de fechamento de conexão (RF-05)
    ws.on('close', () => {
        clients.delete(ws);
        console.log(`[LOG] Cliente desconectado. Total de conexões: ${clients.size}`);
    });

    // 5. Tratamento de erro
    ws.on('error', (error) => {
        console.error(`[LOG] Erro na conexão WebSocket: ${error.message}`);
    });
});

console.log('[LOG] Servidor WebSocket inicializado.');
