const scoreData = [
    { name: "John", score: 1200 },
    { name: "Emma", score: 1500 },
    { name: "Michael", score: 900 },
    { name: "Varun", score: 800 },
    { name: "Nidhin", score: 1000 },
    { name: "Aswathy", score: 1300 },
    { name: "Nandu", score: 1100 },
    { name: "Sophia", score: 950 },
    { name: "David", score: 1400 }
];

// Print each student's total score


let total = {}

scoreData.forEach((value)=>{
    let name = value.name;
    let score = value.score;
    
    total[name] = score;
})
console.log(total)