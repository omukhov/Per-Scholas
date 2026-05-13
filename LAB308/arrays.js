// input data (csv format)
const csv = "ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26"

// Get array arrays from csv text
// Part 2
function getCSV(text) {
    const newLine = '\n';
    const cell = "";
    const comma = ",";
    const row = [];

    // Uses split for split string when program see '\n' 
    // and create new string, which every element split whem program see ','
    return arrayCSV = text.split('\n').map(str => str.split(','));
}

// Get array objects from array arrays
// Part 3
function getArrayObjects(array) {
    let newArray = [];
    
    // loop for getting data insteed first element array (headers)
    for (let i = 1; i < array.length; i++) {

        // Create row from arrays 
        let row = array[i];

        // Create empty objects for filling data
        const objectCSV = {};

        // nested loop for filling object from arrays inside array
        for (let j = 0; j < array[0].length; j++) {
            objectCSV[array[0][j]]= array[i][j];
        }

        // Add new object every iteration loop
        newArray.push(objectCSV);

        
    }
    
    return newArray;
}

// Manipulate array objects
// Part 4
function sortingData(arrayObjects) {
    const newObjectOne = { id: "48", name: "Barry", occupation: "Runner", age: "25" };
    const newObjectTwo = { id: "7", name: "Bilbo", occupation: "None", age: "111" };

    // Delete last element array objects
    arrayObjects.pop();

    // Change second element array with index 1 to newObjectOne
    arrayObjects.splice(1, 0, newObjectOne);

    // Add newObjectTwo in end of array object
    arrayObjects.push(newObjectTwo);

    return arrayObjects;
}

// Convert data from array to csv
// Part 5
function dataBackToCSV(arrayObjects) {

    // Get headers uses function object.keys from first element of array 
    // and uses function join for convert array to string
    const headers = Object.keys(arrayObjects[0]).join(",");

    // Get rows uses function arrayObjects.map which manipulate and create new array,
    // map function see ',' then it split elements and convert to string,
    // and new row spliting when program see '\n' and convert to string
    const rows = arrayObjects.map(obj => Object.values(obj).join(",")).join("\n");

    // Return string with headers and rows
    return `${headers}\n${rows}`;
}

// Call function like nesting dolls
//getArrayObjects(getCSV(csv));
//console.log(getCSV(csv))
//sortingData(getArrayObjects(getCSV(csv)))
dataBackToCSV(sortingData(getArrayObjects(getCSV(csv))));