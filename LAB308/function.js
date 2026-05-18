const groceries = [
  { name: "Milk", expires: "2026-05-10", plural: false },
  { name: "Eggs", expires: "2026-05-20", plural: true },
  { name: "Tofu", expires: "2026-05-01", plural: false },
  { name: "Spinach", expires: "2026-05-13", plural: false },
  { name: "Apples", expires: "2026-06-15", plural: true }
];

const calculateExpiresDays = (groceries) => {
    const currentDate = new Date();
    
    const expiredItems = groceries.filter((grocery) => 
        grocery.expires < currentDate.toISOString());

    expiredItems.forEach(item => {
        let ms = currentDate - new Date(item.expires);

        console.log(
            item.plural 
                ? `${item.name} expired ${Math.trunc(convertDaysFormMS(ms))} days ago!` 
                : "The " + `${item.name} expired ${Math.trunc(convertDaysFormMS(ms))} days ago!` 
        )
    });
}

const convertDaysFormMS = (ms) => {
    return ms/(1000 * 60 * 60 * 24);
}

calculateExpiresDays(groceries);