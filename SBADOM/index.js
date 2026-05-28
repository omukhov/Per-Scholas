const container = document.getElementById("containerSort");
const sortsSelect = document.getElementById("sorts");
const startBtn = document.getElementById("startBtn");
const arraySizeInput = document.getElementById("arraySize");

function renderArray(arr) {
  container.innerHTML = "";

  for (let i = 0; i < arr.length; i++) {
    const bar = document.createElement("div");

    bar.classList.add("bar");

    bar.style.height = arr[i] + "px";

    container.appendChild(bar);
  }
}

function generateRandomArray(size) {
  const arr = [];

  for (let i = 0; i < size; i++) {
    arr.push(Math.floor(Math.random() * 500));
  }

  return arr;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function bubbleSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];

        renderArray(arr);

        await sleep(100);
      }
    }
  }
}

async function selectionSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    let minIndex = i;

    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }

    [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];

    renderArray(arr);

    await sleep(100);
  }
}

let arr = [100, 50, 300, 200, 150];

renderArray(arr);

startBtn.addEventListener("click", () => {
  const selected = sortsSelect.value;
  const size = Number(arraySizeInput.value);

  if (size > 20) {
    alert("Max 20 elements");
    return;
  }

  if (!size || size <= 0) {
    alert("Enter valid number");
    return;
  }

  console.log(selected);
  console.log(size);

  arr = generateRandomArray(size);
  renderArray(arr);
  console.log(arr);

  switch (selected) {
    case "bubble":
      bubbleSort(arr);
      break;

    case "selection":
      selectionSort(arr);
      break;

    // case "merge":
    //   mergeSort(arr);
    //   break;

    // case "quick":
    //   quickSort(arr);
    //   break;
  }
});
