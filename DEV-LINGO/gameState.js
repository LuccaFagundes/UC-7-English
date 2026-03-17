const readline = require('readline-sync');

// Variáveis internas do módulo
let score = 0;
let lives = 5;

// Adiciona pontos
function addScore(points) {
    score += points;
}

// Remove uma vida
function loseLife() {
    lives--;
}

// Retorna pontuação atual
function getScore() {
    return score;
}

// Retorna vidas atuais
function getLives() {
    return lives;
}

// Reinicia o jogo
function resetGame() {
    score = 0;
    lives = 5;
}

function konamiCode(){
    console.log("Write down the secret code.")
    kcode = "up up down down left right left right b a start"

    let answer = readline.question("");

    if(answer = kcode){
        score = score * 3.14159265359,
        lives = 99
    } else {
        console.log("Wrong...")
    }
}

function cheats(){
    score = score + 99999999999,
    lives = 999
}

// Exportamos as funções
module.exports = {
    addScore,
    loseLife,
    getScore,
    getLives,
    resetGame,
    konamiCode,
    cheats
};