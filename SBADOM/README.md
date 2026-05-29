# Sorting Visualizer

A simple sorting visualizer built with vanilla JavaScript, HTML, and CSS.

## Features

- Bubble Sort
- Selection Sort
- Merge Sort
- Quick Sort
- Dynamic array generation
- Color selection
- Animated sorting

## Technologies Used

- HTML5
- CSS3
- JavaScript

## Project Structure

```text
project/
│
├── index.html
├── style.css
└── index.js
```

## How It Works

**Array Rendering**

Bars are dynamically created using:

```js
document.createElement();
DocumentFragment;
appendChild();
```

Each array value becomes a vertical bar whose height represents the number value.

**Sorting Animation**

Animations are created using:

```js
await sleep(100);
```

This pauses the algorithm briefly so the sorting process becomes visible.

**Dynamic Algorithm Selection**

Algorithms are stored inside an object:

```js
const algorithms = {
  bubble: bubbleSort,
  selection: selectionSort,
  merge: mergeSort,
  quick: quickSort,
};
```

The selected algorithm is called dynamically:

```js
const promise = algorithms[selected](arr);
```

## Algorithms Included

**Bubble Sort**

Compares neighboring elements and swaps them if needed.

Time Complexity: O(n²)

**Selection Sort**

Finds the minimum value and places it in the correct position.

Time Complexity: O(n²)

**Quick Sort**

Uses a pivot element and partitions the array recursively.

Average Time Complexity: O(nlogn)

Worst Case:

Time Complexity: O(n²)

**Merge Sort**

Splits the array into smaller parts and merges them back together.

Time Complexity: O(nlogn)

## DOM Features Demonstrated

This project demonstrates:

```js
getElementById
querySelector
querySelectorAll
parentNode
firstElementChild
nextElementSibling
createElement
appendChild
DocumentFragment
classList
textContent
innerHTML
Dynamic style modification
Event listeners
Form validation

```

## Event Listeners

The application uses:

```js
click;
change;
```

Example:

```js
startBtn.addEventListener("click", () => {
  ...
});
```

## Validation

The array size input validates user input:

Minimum: 11
Maximum: 30

Invalid input triggers:

```js
alert("Invalid input");
```

## Async / Await

Sorting algorithms are asynchronous to allow smooth animations:

```js
async function bubbleSort(arr)
```

This allows visual updates during sorting.

## Styling

The application uses Flexbox for graph layout:

```js
#containerSort {
  display: flex;
  align-items: flex-end;
  justify-content: center;
}
```

## Future Improvements

Possible future features:

Speed slider
Pause / Resume
Comparison counter
Sorting time measurement
Additional algorithms
Better UI/UX
Responsive design

## Author

Created by **Artem Omukhov**.
