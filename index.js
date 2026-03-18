const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const secretNumber = Math.floor(Math.random() * 10) + 1;
let attempts = 0;

console.log("Guess a number between 1 and 10!");

function askGuess() {
  rl.question("Your guess: ", (input) => {
    const guess = Number(input);
    attempts++;

    if (guess === secretNumber) {
      console.log(`Correct! You got it in ${attempts} tries!`);
      rl.close();
    } else if (guess < secretNumber) {
      console.log("Too low! Try again.");
      askGuess();
    } else {
      console.log("Too high! Try again.");
      askGuess();
    }
  });
}

askGuess();