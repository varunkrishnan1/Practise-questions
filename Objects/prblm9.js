const products = [
    { pid: 100, pName: 'Apple', brand: '5G', price: 120000, display: 'OLED' },
    { pid: 101, pName: 'Samsung', brand: '4G', price: 90000, display: 'AMOLED' },
    { pid: 102, pName: 'OnePlus', brand: '4G', price: 75000, display: 'Fluid AMOLED' },
    { pid: 103, pName: 'Pixel', brand: '3G', price: 85000, display: 'OLED' },
    { pid: 104, pName: 'Xiaomi', brand: '3G', price: 40000, display: 'Super AMOLED' }
];

// print product name only - 
products.forEach((value)=>console.log(value.pName))


// print all mobile names whose display is oled :
let newone = products.filter((value)=> value.display === "OLED")
let oled = newone.map((value)=>value.pName)
console.log(oled)


// print 3g mobile phone names :
let threeg = products.filter((value)=>value.brand === "3G")
let three = threeg.map((value1)=>value1.pName)
console.log(three)


// sort mobile based on price - sort 
let sortd = products.sort((a,b)=>a.price - b.price)
console.log(sortd)


// print costly mobile price 
let high = products.reduce((pre,curr)=>pre.price > curr.price ? pre : curr)
console.log(high.price)


// print low cost mobile
let low = products.reduce((pre,curr)=>pre.price < curr.price ? pre : curr)
console.log(low.pName)