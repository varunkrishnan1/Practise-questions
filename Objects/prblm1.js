let car = {
    name: "polo",
    model: "petrol",
    manufactorer: "Volswagon",
    price: 800000,
};

// 1. display carname and price

console.log(car.name, car.price)//using normal


let {name,price} = car//using object destructuring
console.log(name,price)


// 2. Check model key is present, if present display its value

if ('model' in car) {
    console.log(car.model);
}


// 3. Add varient as Automatic and manual - new array

car["varient"] = ["Automatic", "Manual"];
console.log(car)

// 4. Add color as red

car['color'] = 'red'
console.log(car)


// 5. update price to 1000000

car['price'] = 1000000
console.log(car)

// add new varient as "hybrid"

car.varient.push('hybrid')
console.log(car)


