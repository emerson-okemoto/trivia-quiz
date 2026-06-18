const WebSocket = require("ws");
const questions = require("./data/questions");

// Cada jogador fica guardado junto com o seu socket.
const players = new Map();

let quizStarted = false;
let questionIndex = 0;
let nextPlayerNumber = 1;

function handleConnection(socket) {
    const player = {
        name: "Jogador " + nextPlayerNumber,
        score: 0,
        answered: false
    };

    nextPlayerNumber = nextPlayerNumber + 1;
    players.set(socket, player);

    sendToOne(socket, {
        type: "info",
        text: "Você entrou no jogo."
    });

    sendRankingToAll();

    if (quizStarted) {
        sendCurrentQuestionToOne(socket);
    }

    socket.on("message", function (data) {
        let message;

        try {
            message = JSON.parse(data.toString());
        } catch (error) {
            sendToOne(socket, {
                type: "info",
                text: "Mensagem inválida recebida pelo servidor."
            });

            return;
        }

        handleMessage(socket, message);
    });

    socket.on("close", function () {
        players.delete(socket);
        sendRankingToAll();
    });
}

function handleMessage(socket, message) {
    if (message.type === "join") {
        changePlayerName(socket, message.name);
    } else if (message.type === "start") {
        startQuiz();
    } else if (message.type === "answer") {
        checkAnswer(socket, message.answerIndex);
    }
}

function changePlayerName(socket, name) {
    const player = players.get(socket);

    if (!player) {
        return;
    }

    if (typeof name === "string" && name.trim() !== "") {
        player.name = name.trim();
    }

    sendRankingToAll();
}

function startQuiz() {
    quizStarted = true;
    questionIndex = 0;

    for (const player of players.values()) {
        player.score = 0;
        player.answered = false;
    }

    sendToAll({
        type: "info",
        text: "O quiz começou."
    });

    sendCurrentQuestionToAll();
    sendRankingToAll();
}

function sendCurrentQuestionToAll() {
    for (const socket of players.keys()) {
        sendCurrentQuestionToOne(socket);
    }
}

function sendCurrentQuestionToOne(socket) {
    const question = questions[questionIndex];

    sendToOne(socket, {
        type: "question",
        number: questionIndex + 1,
        total: questions.length,
        text: question.text,
        alternatives: question.alternatives
    });
}

function checkAnswer(socket, answerIndex) {
    const player = players.get(socket);

    if (!player || !quizStarted) {
        return;
    }

    if (player.answered) {
        sendToOne(socket, {
            type: "info",
            text: "Você já respondeu esta pergunta."
        });

        return;
    }

    player.answered = true;

    const question = questions[questionIndex];

    if (answerIndex === question.correctIndex) {
        player.score = player.score + 1;

        sendToOne(socket, {
            type: "result",
            text: "Resposta Correta. Você ganhou 1 ponto."
        });
    } else {
        sendToOne(socket, {
            type: "result",
            text: "Resposta Errada. Você ganhou 0 ponto."
        });
    }

    sendRankingToAll();

    if (allPlayersAnswered()) {
        setTimeout(nextQuestion, 1500);
    }
}

function allPlayersAnswered() {
    if (players.size === 0) {
        return false;
    }

    for (const player of players.values()) {
        if (!player.answered) {
            return false;
        }
    }

    return true;
}

function nextQuestion() {
    questionIndex = questionIndex + 1;

    if (questionIndex >= questions.length) {
        finishQuiz();
        return;
    }

    for (const player of players.values()) {
        player.answered = false;
    }

    sendCurrentQuestionToAll();
}

function finishQuiz() {
    quizStarted = false;

    sendToAll({
        type: "end",
        text: "Quiz finalizado."
    });

    sendToAll({
        type: "result",
        text: "Veja o ranking."
    });
}

function sendRankingToAll() {
    const ranking = [];

    for (const player of players.values()) {
        ranking.push({
            name: player.name,
            score: player.score
        });
    }

    ranking.sort(function (a, b) {
        return b.score - a.score;
    });

    sendToAll({
        type: "ranking",
        players: ranking
    });
}

function sendToAll(message) {
    const text = JSON.stringify(message);

    for (const socket of players.keys()) {
        if (socket.readyState === WebSocket.OPEN) {
            socket.send(text);
        }
    }
}

function sendToOne(socket, message) {
    if (socket.readyState === WebSocket.OPEN) {
        socket.send(JSON.stringify(message));
    }
}

module.exports = {
    handleConnection
};