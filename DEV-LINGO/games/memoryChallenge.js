const readline = require("readline-sync");
const gameState = require("../gameState");

function memoryChallenge() {
  const words = [
    ["code", "debug", "function", "variable"],
    ["skeleton", "halloween", "pumpkin", "scarecrow"],
    ["summer", "beach", "vacation", "sea"],
  ];

  readline.question("\nPress ENTER when ready...");

  console.clear();

  words.forEach((w) => {
    console.log("\nMemorize these words:");
    console.log(words.join(", "));
    let correct = readline.question("Answer: ");

    if (correct === w.correct) {
      console.log("Correct!");
      gameState.addScore(999);
    } else {
      console.log("Wrong!");
      gameState.loseLife();
    }
  });

  readline.question("\nPress ENTER to continue...");
}

module.exports = memoryChallenge;
