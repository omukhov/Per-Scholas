// Part 1
function fizzBuzz(count) {

    for (let i = 0; i < count; i++) {
        if (i % 3 == 0 && i % 5 == 0 && i != 0) {
                console.log("FizzBuzz");
        } else if (i % 3 == 0 && i != 0) {
            console.log("Fizz");
        } else if (i % 5 == 0 && i != 0) {
            console.log("Buzz")
        } else {
            console.log(i);
        }
    }
}

// Part 2

// Check number prime or not
function isPrime(i) {
    for (let j = 2; j < i; j++) {
        if (i % j === 0) {
            return false;
        }
    }
    return i >= 2;
}

// Get prime numbers
function getPrimeNumbers(number) {
    for (let i = 2; i <= number; i++) {
        if (isPrime(i)) {
            console.log(i);
        }
    }
}

// Get next prime Number
function getNextPrime(number) {
    let i = number;

    while (true) {
        if (isPrime(i)) {
            return i;
        }
        i++;
    }
}

// Part 3 get csv
function getCSV(text) {
    let newLine = '\n';
    let cell = "";
    let comma = ",";
    let row = [];
    for (let i = 0; i < text.length; i++) {
        if (text[i] == newLine) {
            row.push(cell);
            cell = "";

            console.log(row[0], row[1], row[2], row[3]);

            row = [];
            continue;
        }

        if (text[i] == comma) {
            row.push(cell);
            cell = "";
        } else {
            cell += text[i];
        }
        
    }
}

// fizzBuzz(100);
// getPrimeNumbers(10);
// console.log(getNextPrime(10));

//Part 3
const csv = "Index,Mass (kg),Spring 1 (m),Spring 2 (m)\n1,0.00,0.050,0.050\n2,0.49,0.066,0.066\n3,0.98,0.087,0.080\n4,1.47,0.116,0.108\n5,1.96,0.142,0.138\n6,2.45,0.166,0.158\n7,2.94,0.193,0.174\n8,3.43,0.204,0.192\n9,3.92,0.226,0.205\n10,4.41,0.238,0.232"
//getCSV(csv);


function Calculate() {
    const weeklyExpenses = [
    [12.50, 5.00, 20.25], // Monday
    [8.00],               // Tuesday
    [15.75, 3.10],        // Wednesday
    [50.00, 12.00],       // Thursday
    [10.50, 4.25, 3.50],  // Friday
    [100.00, 25.00],      // Saturday
    [15.00]               // Sunday
    ];

    let totalDayExpenses = [];
    let totalExpenses = 0;
    let initialValue = 0;

    weeklyExpenses.forEach((Element) => 
        totalDayExpenses.push(Element.reduce((acc, currentValue) => 
            acc + currentValue, initialValue))
    )

    totalExpenses = weeklyExpenses.flat().reduce((acc, currentValue) => 
            acc + currentValue, initialValue);

    console.log(totalDayExpenses);
    console.log(totalExpenses)      
}



Calculate();