// Cache at least one element using selectElementById.
const container = document.getElementById("containerSort");
const sortsSelect = document.getElementById("sorts");
// Cache at least one element using querySelector or querySelectorAll.
const startBtn = document.querySelector("button");
const arraySizeInput = document.getElementById("arraySize");
const sortNameFragment = new DocumentFragment();
const form = document.querySelector("form");
const colorSelect = document.getElementById("colors");

function changeColor() {
  // Go up DOM (to form)
  const form = colorSelect.parentNode;

  // Get first element label
  const label = form.firstElementChild;

  // Get get next element select choise
  const realSelect = label.nextElementSibling;

  const bars = document.querySelectorAll(".bar");

  bars.forEach((bar) => {
    bar.style.background = realSelect.value;
  });
}

function renderArray(arr) {
  container.innerHTML = "";

  for (let i = 0; i < arr.length; i++) {
    const bar = document.createElement("div");
    changeColor();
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

async function quickSort(arr, left = 0, right = arr.length - 1) {
  if (left >= right) return;

  let pivotIndex = await partition(arr, left, right);

  await quickSort(arr, left, pivotIndex - 1);

  await quickSort(arr, pivotIndex + 1, right);
}

async function partition(arr, left, right) {
  const pivot = arr[right];

  let i = left;

  for (let j = left; j < right; j++) {
    if (arr[j] < pivot) {
      [arr[i], arr[j]] = [arr[j], arr[i]];

      renderArray(arr);

      await sleep(100);

      i++;
    }
  }

  [arr[i], arr[right]] = [arr[right], arr[i]];

  renderArray(arr);

  await sleep(100);

  return i;
}

async function mergeSort(arr, left = 0, right = arr.length - 1) {
  if (left >= right) return;

  const middle = Math.floor((left + right) / 2);

  await mergeSort(arr, left, middle);

  await mergeSort(arr, middle + 1, right);

  await merge(arr, left, middle, right);
}

async function merge(arr, left, middle, right) {
  const leftArray = arr.slice(left, middle + 1);

  const rightArray = arr.slice(middle + 1, right + 1);

  let i = 0;
  let j = 0;
  let k = left;

  while (i < leftArray.length && j < rightArray.length) {
    if (leftArray[i] <= rightArray[j]) {
      arr[k] = leftArray[i];

      i++;
    } else {
      arr[k] = rightArray[j];

      j++;
    }

    renderArray(arr);

    await sleep(100);

    k++;
  }

  while (i < leftArray.length) {
    arr[k] = leftArray[i];

    i++;
    k++;

    renderArray(arr);

    await sleep(100);
  }

  while (j < rightArray.length) {
    arr[k] = rightArray[j];

    j++;
    k++;

    renderArray(arr);

    await sleep(100);
  }
}

let arr = [100, 50, 300, 200, 150];

renderArray(arr);

startBtn.addEventListener("click", () => {
  const selected = sortsSelect.value;
  const size = Number(arraySizeInput.value);
  const sortName = document.createElement("div");
  sortName.textContent = `${selected} sort`;
  sortName.style.textAlign = "center";
  sortName.style.width = "100%";
  sortName.style.display = "block";
  sortName.style.marginTop = "20px";
  sortName.style.fontFamily = '"Courier New", Courier, monospace';
  sortNameFragment.append(sortName);
  container.after(sortNameFragment);

  if (size > 30) {
    alert("Max 30 elements");
    return;
  }

  if (!size || size <= 10) {
    alert("Enter valid number");
    return;
  }

  arr = generateRandomArray(size);
  renderArray(arr);

  switch (selected) {
    case "bubble":
      bubbleSort(arr);
      break;

    case "selection":
      selectionSort(arr);
      break;

    case "merge":
      mergeSort(arr);
      break;

    case "quick":
      quickSort(arr);
      break;
  }
});
