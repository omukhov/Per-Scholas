// Cache at least one element using selectElementById.
const container = document.getElementById("containerSort");
const sortsSelect = document.getElementById("sorts");
// Cache at least one element using querySelector or querySelectorAll.
const startBtn = document.querySelector("button");
const arraySizeInput = document.getElementById("arraySize");
const form = document.querySelector("form");
const colorSelect = document.getElementById("colors");
const sortName = document.createElement("div");

// Object with functions
const algorithms = {
  bubble: bubbleSort,
  selection: selectionSort,
  merge: mergeSort,
  quick: quickSort,
};

// Function for changing graph color
function changeColor() {
  // Go up DOM (to form)
  const form = colorSelect.parentNode;

  // Get first element label
  const label = form.firstElementChild;

  // Get get next element select choise
  const realSelect = label.nextElementSibling;

  return realSelect.value;
}

// Render graph
function renderArray(arr) {
  // Modify the HTML or text content of at least one element in response to user interaction using innerHTML, innerText, or textContent.
  container.innerHTML = "";

  // Use the DocumentFragment interface or HTML templating with the cloneNode method to create templated content.
  const fragment = document.createDocumentFragment();

  const color = changeColor();

  // Iterate over a collection of elements to accomplish some task.
  for (let i = 0; i < arr.length; i++) {
    // Create at least one element using createElement.
    const bar = document.createElement("div");
    // Modify the style and/or CSS classes of an element in response to user interactions using the style or classList properties.
    bar.classList.add("bar");
    bar.style.height = arr[i] + "px";
    bar.style.background = color;
    // Use appendChild and/or prepend to add new elements to the DOM.
    fragment.appendChild(bar);
  }
  container.appendChild(fragment);
}

// Generate random array, user would choose a size
function generateRandomArray(size) {
  const arr = [];

  for (let i = 0; i < size; i++) {
    arr.push(Math.floor(Math.random() * 500));
  }

  return arr;
}

// Function for animation graph, without this, it will be Instantly
function sleep(ms) {
  // Use at least two Browser Object Model (BOM) properties or methods.
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Add sortName under graph
function addSortName(selected) {
  sortName.textContent = `${selected} sort`;
  sortName.style.textAlign = "center";
  sortName.style.width = "100%";
  sortName.style.display = "block";
  sortName.style.marginTop = "20px";
  sortName.style.fontFamily = '"Courier New", Courier, monospace';
  container.after(sortName);
}

// Sizing graph
let arr = [100, 50, 300, 200, 150];

renderArray(arr);

// Register at least two different event listeners and create the associated event handler functions.
arraySizeInput.addEventListener("change", () => {
  const size = Number(arraySizeInput.value);
  // Include at least one form and/or input with DOM event-based validation. (This can be the same form or input as the one above, but should include event-based validation in addition to the HTML attribute validation.)
  if (size > 30 || !size || size <= 10) {
    // Use at least two Browser Object Model (BOM) properties or methods.
    alert("Invalid input");
    startBtn.disabled = false;
    return;
  }
});

// Register at least two different event listeners and create the associated event handler functions.
startBtn.addEventListener("click", () => {
  // Modify at least one attribute of an element in response to user interaction.
  startBtn.disabled = true;

  const selected = sortsSelect.value;
  const size = Number(arraySizeInput.value);
  addSortName(selected);

  sortName.textContent = `${sortsSelect.value} sort`;

  arr = generateRandomArray(size);
  renderArray(arr);

  // choose function dynamically, and waiting until function didn't finish
  const promise = algorithms[selected](arr);

  // After finish every time button became not disabled
  promise.finally(() => {
    startBtn.disabled = false;
  });
});

// Sorting functions i got from google
// Bubble sort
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

// Selection sort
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

// Quick sort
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

// Merge sort
// Divide array for 2 parts
async function mergeSort(arr, left = 0, right = arr.length - 1) {
  if (left >= right) return;

  const middle = Math.floor((left + right) / 2);

  await mergeSort(arr, left, middle);

  await mergeSort(arr, middle + 1, right);

  await merge(arr, left, middle, right);
}

// Get 2 parts of array and combine them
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
