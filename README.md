# Quiz WebSocket Simples

Este projeto foi simplificado para ajudar alunos iniciantes a entenderem WebSocket.

A ideia principal é esta:

1. O navegador abre uma conexão WebSocket com o servidor.
2. O navegador envia mensagens para o servidor.
3. O servidor recebe essas mensagens.
4. O servidor responde para um jogador ou envia uma mensagem para todos.

## Tecnologias usadas

- HTML
- CSS
- JavaScript
- Node.js
- Express
- ws (biblioteca WebSocket)

## Como executar

Entre na pasta do projeto:

```bash
cd trivia-quiz-simples
```

Instale as dependências:

```bash
npm install
```

Execute o servidor:

```bash
npm start
```

Abra no navegador:

```text
http://localhost:3000
```

Para testar multiplayer, abra o mesmo endereço em duas ou mais abas.

## Estrutura do projeto

```text
trivia-quiz-simples/
├── data/
│   └── questions.js
├── public/
│   ├── index.html
│   ├── style.css
│   └── client.js
├── package.json
├── README.md
└── server.js
```

## O que foi simplificado

- Sem tempo por pergunta.
- Sem pontuação por velocidade.
- Sem sala.
- Sem modo de espera.
- Sem separação em muitos arquivos.
- Sem regras avançadas.

O objetivo é mostrar o básico do WebSocket com clareza.

## Mensagens usadas no WebSocket

O cliente envia mensagens assim:

```js
sendMessage({
    type: "join",
    name: "Ana"
});
```

O servidor responde mensagens assim:

```js
sendToAll({
    type: "ranking",
    players: ranking
});
```

Antes de enviar, a mensagem vira texto com JSON.stringify().

Depois de receber, o texto volta a ser objeto com JSON.parse().

## Fluxo do jogo

1. O aluno digita o nome e clica em "Entrar".
2. O navegador envia uma mensagem do tipo "join".
3. O servidor salva o nome do jogador.
4. Um aluno clica em "Iniciar quiz".
5. O navegador envia uma mensagem do tipo "start".
6. O servidor envia a pergunta para todos.
7. Cada jogador responde.
8. O servidor verifica a resposta e atualiza o ranking.
9. Quando todos respondem, o servidor passa para a próxima pergunta.
10. No final, o servidor encerra o quiz.
