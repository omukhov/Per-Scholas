
// Part 1
const arrayNumbers = [9, 4, 3, 13, 12, 32, 1];
const arrayStrings = ['safqege', 'dqfg2e21dw', '2', 'ewrew', 'Eloo'];
const number = 9;

// get sum from array number
const getSumNumbers = (arrayNumbers) =>   
    arrayNumbers.reduce((acc, currentValue) => 
        acc + currentValue, 0);

// get average from array number
const getAverageNumbers = (arrayNumbers) =>  
    arrayNumbers.reduce((acc, currentValue) => 
        acc + currentValue, 0) / arrayNumbers.length;

// get longest string from array strings
const getLongestString = (arrayStrings) => 
    arrayStrings.reduce((acc, currentValue) => 
        acc.length >= currentValue.length ? acc : currentValue);

// get array strings where string length greater than number
const getArrayStrings = (arrayStrings, number) => 
    newArrayStrings = arrayStrings.filter((value) => 
        value.length > number);

// Recursion
const getNumbersWithoutLoops = (number) => {
    if ( number == 0) {
        return 0;
    }

    getNumbersWithoutLoops(number - 1);
    console.log(number);
}

//getNumbersWithoutLoops(number)
//getArrayStrings(arrayStrings, 6);
//console.log(getLongestString(arrayStrings))
// console.log(getSumNumbers(arrayNumbers))
// console.log(getAverageNumbers(arrayNumbers))


// Part 2
const data = [{ id: "42", name: "Bruce", occupation: "Knight", age: "41" },
 { id: "48", name: "Barry", occupation: "Runner", age: "25" },
 { id: "57", name: "Bob", occupation: "Fry Cook", age: "19" },
 { id: "63", name: "Blaine", occupation: "Quiz Master", age: "58" },
 { id: "7", name: "Bilbo", occupation: "None", age: "111" }];


// sort array by age 
const sortByAge = (data) => 
    data.sort((a, b) => a.age - b.age);

// get newArray with elements greater than age 50
const greaterAgeThan50 = (data) => 
    data.filter(x => x.age > 50);

// change key job to occupation and increment age
const changeKey = (data) => {
    data.forEach(element => 
        {
            element.job = element.occupation
            element.age++;
            delete element.occupation;
        }
    );

    return data;
}

// get sum of ages
const sumOfAges = (data) => 
    data.reduce((acc, currentValue) => 
        acc + Number(currentValue.age), 0
    );

// get average age
const averageAge = (data) => 
    data.reduce((acc, currentValue) => 
        acc + Number(currentValue.age), 0
    ) / data.length;

//  console.log(sortByAge(data));
//  console.log(greaterAgeThan50(data));
// console.log(changeKey(data))
// console.log(sumOfAges(data));
// console.log(averageAge(data))

// Part 3

// change age by copy
const changeAgeByCopy = (data, key, value) => {
    const obj = data.find(x => x[key] == value);
    obj.age++;
    return obj.age;
}

// change age
const changeAge = (data, key, value) => {
    data.find(x => x[key] == value).age++;
}

// changeAge(data, 'name', 'Barry')
// console.log(data)

// set age if the object does not yet contain an age field, 
// create one and set it to 0. Also, add (or modify, as appropriate) 
// an updated_at field that stores a Date object with the current time.
const setAge = (data, key, value, newAge) => {
    const obj = data.find(x => x[key] == value);

    if (obj) {

        if (!('age' in obj)) {
            obj.age = 0;
        }

        if (newAge !== undefined) {
            obj.age = newAge;
        }

        obj.updated_at = new Date();
    }

    return data;
};
