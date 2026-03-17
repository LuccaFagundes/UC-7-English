const readline = require("readline-sync");
const gameState = require("../gameState");

function detectiveStory() {
  let clueState = 0;
  
  console.log("\nYou are a detective hired to solve the mystery dungeon disappearances.");
  console.log("\nChoose the correct choice:");

  const clues = [
    {
      question:
        "The Dungeon Captain Riolu ____(send - past) an envoy to search the missing Pokemon.",
      choice: "\n 1 - sent \n 2 - sends \n 3 - sending",
      correct: "1",
    },
    {
      question: "test 1",
      choice: "\n 1 - \n 2 - \n 3 - ",
      correct: "3",
    },
    {
      question: "test 2",
      choice: "\n 1 - \n 2 - \n 3 - ",
      correct: "3",
    },
    {
      question: "test 3",
      choice: "\n 1 - \n 2 - \n 3 - ",
      correct: "1",
    },
    {
      question: "test 4",
      choice: "\n 1 - \n 2 - \n 3 - ",
      correct: "2",
    },
  ];

  clues.forEach((Q) => {
    console.log(Q.question)
    console.log(Q.choice)

    let answer = readline.question("Your deduction: ");

    if (answer == Q.correct) {
      console.log("Correct assesment!");
      gameState.addScore(25);
      clueState = clueState + 1
    } else {
      console.log("Not quite!");
      gameState.loseLife();
    }

  });

  switch (clueState) {
    case 0:
      console.log("")
    break;
    case 1:
      console.log("")
      break;
    case 2:
      console.log("")
      break;
    case 3:
      console.log("")
      break;
    case 4:
      console.log("")
      break;
    case 5:
      console.log("")
      break;
      default:
        console.log("")
        break;
      }

  readline.question("\nPress ENTER to continue...");
}

module.exports = detectiveStory;
