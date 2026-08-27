// Create random number
const systemNumber = Math.floor(Math.random() * 100) + 1;

// Create grid and give it styles
const grid = document.getElementById("grid-container");
grid.style.display = "flex";
grid.style.flexWrap = "wrap";
grid.style.maxWidth = "600px";
grid.style.width = "100%";
grid.style.marginTop = "20px";
grid.style.border = "1px solid red";

// Create h2 with default value
const h2 = document.createElement("h2");
h2.textContent = `You have 10 guesses remaining.`;
grid.before(h2);

const frag = document.createDocumentFragment();

// Fill grid with value numbers
for (let i = 1; i <= 100; i++) {
  let div = document.createElement("div");
  div.classList.add("box");
  div.textContent = i;

  frag.appendChild(div);
}

grid.appendChild(frag);

//returns HTML collection
let boxes = document.getElementsByClassName("box");

//converts into array so we can use regular array methods
Array.from(boxes).forEach((element, index) => {
  element.style.backgroundColor = "#fff";
  element.style.outline = "1px solid black";
  element.style.flex = "10%";
  element.style.display = "flex";
  element.style.justifyContent = "center";
  element.style.alignItems = "center";
  element.style.height = "50px";
});

// Make function for waiting browser to get every styles and js
requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    const userNumber = window.prompt("Guess a number between 1 and 100!");

    checkNumber(userNumber, systemNumber);
  });
});

// async function for fill cells together with prompts
// prompts very bad working with browser
async function checkNumber(userNumber, systemNumber) {
  let number = userNumber;
  for (let i = 10; i >= 0; i--) {
    h2.textContent = `You have ${i} guesses remaining.`;
    if (number < systemNumber) {
      fillCells(number, "up");

      await sleep(0);

      number = window.prompt(
        `Your number is higher than ${number}.\n
        You have ${i} guesses left! ${systemNumber}`,
      );
      continue;
    } else if (number > systemNumber) {
      fillCells(number, "down");

      await sleep(0);

      number = window.prompt(
        `Your number is lower than ${number}.\n
        You have ${i} guesses left! ${systemNumber}`,
      );
      continue;
    } else if (number == systemNumber) {
      fillCells(number, "center");

      await sleep(0);

      alert("Nice job! You guessed correctly!");
      break;
    }
  }
}

// base settimeout
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Function for filling cells red of green background
function fillCells(number, direction) {
  const cells = document.querySelectorAll(".box");
  cells.forEach((cell) => {
    const cellNumber = Number(cell.textContent);

    if (direction === "up" && cellNumber <= number) {
      cell.style.backgroundColor = "red";
    }

    if (direction === "down" && cellNumber >= number) {
      cell.style.backgroundColor = "red";
    }

    if (direction === "center" && cellNumber == number) {
      cell.style.backgroundColor = "green";
    }
  });
}
