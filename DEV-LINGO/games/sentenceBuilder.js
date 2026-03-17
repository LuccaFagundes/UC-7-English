const readline = require("readline-sync");
const gameState = require("../gameState");

function sentenceBuilder() {
  const challenge = [
    {
      words: ["developer", "is", "He", "a"],
      correct: "He is a developer",
    },
    {
      words: ["a", "slow", "is", "Confidence", "killer", "insidious", "and"],
      correct: "Confidence is a slow and insidious killer",
    },
    {
      words: ["gun", "one", "with", "bullet", "A"],
      correct: "A gun with one bullet",
    },
    {
      words: ["What's","9","plus","ten?"],
      correct: "21",
    },
  ];

  challenge.forEach(w => {

    console.log("\n" + w.words);
    w.words.join(" | ")

    let correct = readline.question("Answer: ");

    if(correct === w.correct){
        console.log("Correct!");
        gameState.addScore(999);
    } else {
        console.log("Wrong!");
        gameState.loseLife();
    }
  })

  readline.question("\nPress ENTER to continue...");
}

module.exports = sentenceBuilder;
