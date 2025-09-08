const salesData = [
    { city: "NewYork", sales: 5000 },
    { city: "LosAngeles", sales: 7000 },
    { city: "Chicago", sales: 6000 },
    { city: "NewYork", sales: 8000 },
    { city: "LosAngeles", sales: 6500 },
    { city: "Chicago", sales: 9000 },
    { city: "Houston", sales: 4000 },
    { city: "Houston", sales: 5500 },
];
//print location with highest sales
// output = {newYork:8000,LosAngeles:7000,..etc}

let highsales = salesData.reduce((pre, curr) =>
    pre.sales > curr.sales ? pre : curr
);

let newone = {[highsales.city]:highsales.sales}
console.log(newone)


