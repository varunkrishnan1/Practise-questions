// input = [2,3,4]
// output = [12,8,6]

let input = [2,3,4]
let new_input = input.reduce((pre,curr)=>pre * curr)
let output = [ ]

for(i=2;i<=4; i++){
    output.push(new_input/i)
    
}
console.log(output)