const statusText = document.getElementById("status");
const nameInput = document.getElementById("nameInput");
const joinButton = document.getElementById("joinButton");
const startButton = document.getElementById("startButton");
const questionTitle = document.getElementById("questionTitle");
const questionNumber = document.getElementById("questionNumber");
const answers = document.getElementById("answers");
const messageText = document.getElementById("messageText");
const ranking = document.getElementById("ranking");

let protocol = "ws://";

if (window.location.protocol === "https:") {
    protocol = "wss://";
}

// Aqui o navegador abre a conexão WebSocket com o servidor.
const socket = new WebSocket(protocol + window.location.host);

socket.addEventListener("open", function () {
    statusText.textContent = "Conectado ao servidor.";
});

socket.addEventListener("close", function () {
    statusText.textContent = "Desconectado do servidor.";
});

// Aqui o navegador recebe mensagens do servidor.
socket.addEventListener("message", function (event) {
    const message = JSON.parse(event.data);
    receiveMessage(message);
});

joinButton.addEventListener("click", function () {
    sendMessage({
        type: "join",
        name: nameInput.value
    });
});

startButton.addEventListener("click", function () {
    sendMessage({
        type: "start"
    });
});

function receiveMessage(message) {
    if (message.type === "info") {
        messageText.textContent = message.text;
    } else if (message.type === "question") {
        showQuestion(message);
    } else if (message.type === "result") {
        messageText.textContent = message.text;
    } else if (message.type === "ranking") {
        showRanking(message.players);
    } else if (message.type === "end") {
        questionTitle.textContent = message.text;
        questionNumber.textContent = "";
        answers.innerHTML = "";
    }
}

function showQuestion(question) {
    questionTitle.textContent = question.text;
    questionNumber.textContent = "Pergunta " + question.number + " de " + question.total;
    messageText.textContent = "Escolha uma resposta.";
    answers.innerHTML = "";

    for (let index = 0; index < question.alternatives.length; index++) {
        const button = document.createElement("button");
        button.textContent = question.alternatives[index];

        button.addEventListener("click", function () {
            sendMessage({
                type: "answer",
                answerIndex: index
            });
        });

        answers.appendChild(button);
    }
}

function showRanking(players) {
    ranking.innerHTML = "";

    for (let index = 0; index < players.length; index++) {
        const item = document.createElement("li");
        item.textContent = players[index].name + " : " + players[index].score + " ponto(s)";
        ranking.appendChild(item);
    }
}

// Aqui o navegador envia uma mensagem para o servidor.
function sendMessage(message) {
    socket.send(JSON.stringify(message));
}
