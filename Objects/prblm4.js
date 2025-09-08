const weatherData = [
    { district: "Thrissur", temp: 32 },
    { district: "Thiruvananthapuram", temp: 33 },
    { district: "Kozhikode", temp: 31 },
    { district: "Thrissur", temp: 28 },
    { district: "Kozhikode", temp: 27 },
    { district: "Ernakulam", temp: 26 },
    { district: "Ernakulam", temp: 30 },
    { district: "Thiruvananthapuram", temp: 29 },
]

// print district with its highest temperature

let newone = weatherData.reduce((pre, curr) =>
    pre.temp > curr.temp ? pre : curr
);

let result = {[newone.district]:newone.temp}
console.log(result)







