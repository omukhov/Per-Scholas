// Part 1
const radius = 5;
const PI = 3.1415;
const area = PI * radius * radius; //78.5375
const plantSpace = 0.8;
let plantsCount = 100;

try {
    if (plantsCount * plantSpace > area) {
        throw new Error("Too much plants for this area");
    }

    // 62.83 - it's pruned
    // 39.26875 - it's monitored
    if (plantsCount * plantSpace < area) {
        console.log("First week")
        let growthArea = plantsCount * plantSpace;
        const eightyPercent = area * 0.8;
        const fiftyPercent = area * 0.5;
        console.log(`Area is not finished ${growthArea}`)
        plantsCount *= 2;
        console.log(plantsCount);
        if (eightyPercent < growthArea) {
            console.log("It's Pruned");
        } else if (fiftyPercent < growthArea && growthArea < eightyPercent) {
            console.log("It's Monitored");
        } else if (growthArea < fiftyPercent) {
            console.log("It's Planted");
        }
        console.log("--------------");
    } else {
            console.log(`Area is finish`);
    }

    if (plantsCount * plantSpace < area) {
        console.log("Second week")
        let growthArea = plantsCount * plantSpace;
        const eightyPercent = area * 0.8;
        const fiftyPercent = area * 0.5;
        console.log(`Area is not finish ${plantsCount * plantSpace}`)
        plantsCount *= 2;
        console.log(plantsCount);
        if (eightyPercent < growthArea) {
            console.log("It's Pruned");
        } else if (fiftyPercent < growthArea && growthArea < eightyPercent) {
            console.log("It's Monitored");
        } else if (growthArea < fiftyPercent) {
            console.log("It's Planted");
        }
        console.log("--------------");
    } else {
        console.log(`Area is finish`);
    }

    if (plantsCount * plantSpace < area) {
        console.log("Third week")
        let growthArea = plantsCount * plantSpace;
        const eightyPercent = area * 0.8;
        const fiftyPercent = area * 0.5;
        console.log(`Area is not finish ${plantsCount * plantSpace}`)
        plantsCount *= 2;
        console.log(plantsCount);
        if (eightyPercent < growthArea) {
            console.log("It's Pruned");
        } else if (fiftyPercent < growthArea && growthArea < eightyPercent) {
            console.log("It's Monitored");
        } else if (growthArea < fiftyPercent) {
            console.log("It's Planted");
        }
        console.log("--------------");
    } else {
        console.log(`Area is finish`);
    }

    if (plantsCount * plantSpace < area) {
        console.log("Fourth week")
        let growthArea = plantsCount * plantSpace;
        const eightyPercent = area * 0.8;
        const fiftyPercent = area * 0.5;
        console.log(`Area is not finish ${plantsCount * plantSpace}`)
        plantsCount *= 2;
        console.log(plantsCount);
        if (eightyPercent < growthArea) {
            console.log("It's Pruned");
        } else if (fiftyPercent < growthArea && growthArea < eightyPercent) {
            console.log("It's Monitored");
        } else if (growthArea < fiftyPercent) {
            console.log("It's Planted");
        }
        console.log("--------------");
    } else {
        console.log(`Area is finish`);
    }
} catch (error) {
    console.error("Error: ", error.message);
}


// Part 2 
let plants = 100;

{
    const growthArea = plants * plantSpace;
    let radius
    const PI = 3.1415;
    console.log(growthArea);
    radius = Math.sqrt(growthArea / PI);
    console.log(radius);
    plants *= 2;
    console.log("_________");
}
{
    const growthArea = plants * plantSpace;
    let radius
    const PI = 3.1415;
    console.log(growthArea);
    radius = Math.sqrt(growthArea / PI);
    console.log(radius);
    plants *= 2;
    console.log("_________");
}
{
    const growthArea = plants * plantSpace;
    let radius
    const PI = 3.1415;
    console.log(growthArea);
    radius = Math.sqrt(growthArea / PI);
    console.log(radius);
    plants *= 2;
    console.log("_________");
}
{
    const growthArea = plants * plantSpace;
    let radius
    const PI = 3.1415;
    console.log(growthArea);
    radius = Math.sqrt(growthArea / PI);
    console.log(radius);
    plants *= 2;
    console.log("_________");
}
{
    const growthArea = plants * plantSpace;
    let radius
    const PI = 3.1415;
    console.log(growthArea);
    radius = Math.sqrt(growthArea / PI);
    console.log(radius);
    plants *= 2;
    console.log("_________");
}
{
    const growthArea = plants * plantSpace;
    let radius
    const PI = 3.1415;
    console.log(growthArea);
    radius = Math.sqrt(growthArea / PI);
    console.log(radius);
    plants *= 2;
    console.log("_________");
}
{
    const growthArea = plants * plantSpace;
    let radius
    const PI = 3.1415;
    console.log(growthArea);
    radius = Math.sqrt(growthArea / PI);
    console.log(radius);
    plants *= 2;
    console.log("_________");
}
{
    const growthArea = plants * plantSpace;
    let radius
    const PI = 3.1415;
    console.log(growthArea);
    radius = Math.sqrt(growthArea / PI);
    console.log(radius);
    plants *= 2;
    console.log("_________");
}
{
    const growthArea = plants * plantSpace;
    let radius
    const PI = 3.1415;
    console.log(growthArea);
    radius = Math.sqrt(growthArea / PI);
    console.log(radius);
    plants *= 2;
    console.log("_________");
}
{
    const growthArea = plants * plantSpace;
    let radius
    const PI = 3.1415;
    console.log(growthArea);
    radius = Math.sqrt(growthArea / PI);
    console.log(radius);
    plants *= 2;
    console.log("_________");
}


