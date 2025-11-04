# POC Chat em Tempo Real com WebSocket (Node.js)

## 1. Introdução

Esta Prova de Conceito (POC) implementa um sistema de chat em tempo real utilizando o protocolo **WebSocket** sobre **Node.js** e a biblioteca `ws`. O objetivo principal é demonstrar a viabilidade, estabilidade e performance básica da comunicação **full-duplex** entre um cliente web (Frontend) e um servidor (Backend), abordando os requisitos essenciais para a comunicação em sistemas distribuídos.

## 2. Objetivo e Escopo

O objetivo é construir um protótipo funcional de chat em tempo real que permita a troca de mensagens instantâneas entre vários clientes conectados.

| Inclusões (Escopo) | Exclusões (Fora do Escopo) |
| :--- | :--- |
| Conexão WebSocket cliente ↔ servidor. | Persistência de histórico em banco de dados. |
| Envio/recepção de mensagens de texto em tempo real. | Autenticação avançada e autorização (OAuth, etc.). |
| Interface web básica para demonstração do fluxo. | Balanceamento de carga ou orquestração em cluster. |
| Logs mínimos de eventos no servidor para análise. | Recursos avançados (upload de arquivos, criptografia ponta-a-ponta, etc.). |

## 3. Tecnologias Propostas

*   **Backend:** Node.js (Runtime JavaScript)
*   **Biblioteca WebSocket:** `ws` (implementação leve do protocolo WebSocket para Node.js)
*   **Frontend:** HTML5, CSS3 e JavaScript (API WebSocket nativa do navegador)

## 4. Requisitos Funcionais (RF)

A POC atende aos seguintes requisitos funcionais definidos no roteiro:

| ID | Requisito Funcional | Status |
| :--- | :--- | :--- |
| **RF-01** | O sistema deve permitir que um cliente conecte-se ao servidor via WebSocket. | Implementado |
| **RF-02** | O cliente deve poder enviar uma mensagem de texto ao servidor. | Implementado |
| **RF-03** | O servidor deve transmitir a mensagem recebida para todos os clientes conectados (broadcast). | Implementado |
| **RF-04** | O cliente deve exibir mensagens recebidas com identificador do remetente e `timestamp`. | Implementado |
| **RF-05** | O servidor deve detectar fechamento de conexão e atualizar a lista de clientes ativos. | Implementado |

## 5. Protocolo de Mensagens (JSON)

As mensagens trocadas entre cliente e servidor utilizam um protocolo JSON leve com os seguintes metadados:

```json
{
    "type": "message",
    "user": "Nome do Usuário",
    "text": "Conteúdo da mensagem",
    "timestamp": "2025-10-28T12:30:00.000Z" // Adicionado pelo servidor
}
```

## 6. Critérios de Aceitação (CA)

Os testes manuais devem validar os seguintes critérios:

*   **CA-01:** Ao menos dois clientes conectados simultaneamente conseguem trocar mensagens com entrega correta e exibição imediata.
*   **CA-02:** O servidor aceita conexões WebSocket e não apresenta erro crítico ao conectar/desconectar clientes repetidamente durante testes.
*   **CA-03:** Log de eventos é gerado para conexões e mensagens, permitindo auditoria básica.

## 7. Instalação e Uso

### Pré-requisitos

*   Node.js (versão LTS recomendada)
*   npm (gerenciador de pacotes do Node.js)

### 7.1. Configuração do Projeto

1.  Clone ou baixe o código-fonte para o seu ambiente.
2.  Navegue até o diretório do projeto:
    ```bash
    cd websocket-chat-poc
    ```
3.  Instale as dependências (apenas a biblioteca `ws`):
    ```bash
    npm install
    ```

### 7.2. Execução do Servidor

O servidor Node.js é responsável por servir o arquivo `index.html` (frontend) e gerenciar as conexões WebSocket.

Para iniciar o servidor:
```bash
node server.js
```

O servidor será iniciado na porta `8080`.

```
Servidor HTTP rodando na porta 8080
Acesse http://localhost:8080 no seu navegador.
[LOG] Servidor WebSocket inicializado.
```

### 7.3. Acesso ao Cliente

1.  Abra seu navegador e acesse: `http://localhost:8080`
2.  Para testar o broadcast (CA-01), abra a mesma URL em uma nova aba ou janela.
3.  Defina um nome de usuário diferente em cada aba e comece a enviar mensagens.

### 7.4. Estrutura de Arquivos

| Arquivo | Descrição |
| :--- | :--- |
| `server.js` | Backend em Node.js. Configura o servidor HTTP e o servidor WebSocket (`ws`), gerencia conexões e realiza o broadcast de mensagens. |
| `index.html` | Frontend (Cliente Web). Contém HTML, CSS e JavaScript para estabelecer a conexão WebSocket e gerenciar a interface de chat. |
| `package.json` | Metadados do projeto e lista de dependências (`ws`). |
| `README.md` | Este arquivo de documentação. |

---