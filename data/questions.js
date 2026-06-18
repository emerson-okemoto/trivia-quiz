// Lista de perguntas.
// correctIndex indica qual alternativa esta correta.

const { text } = require("express");

const questions = [
    {
        text: "HTML é uma linguagem de programação?",
        alternatives: ["Sim", "Não", "Depende", "Nenhuma das alternativas anteriores"],
        correctIndex: 1
    },
    {
        text: "PHP é uma linguagem de programação?",
        alternatives: ["Sim", "Não", "Depende", "Nenhuma das alternativas anteriores"],
        correctIndex: 0
    },
    {
        text: "O que é JavaScript?",
        alternatives: ["Uma linguagem de programação", "Um banco de dados", "Um sistema operacional", "Um editor de video"],
        correctIndex: 0
    },
    {
        text: "O que é Node.js?",
        alternatives: ["Um navegador", "Um ambiente para executar JavaScript no servidor", "Uma linguagem de programação", "Um arquivo CSS"],
        correctIndex: 1
    },
    {
        text: "Para que serve o WebSocket?",
        alternatives: ["Trocar mensagens em tempo real", "Criar imagens", "Formatar textos", "Salvar arquivos JSON"],
        correctIndex: 0
    }
];

module.exports = questions;
