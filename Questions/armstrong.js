let num = 153;
let og = num;
let sum = 0;

while(num>0){
    let digit = num % 10;
    sum = sum + digit ** 3;
    num = Math.floor(num/10)
}

if(sum==og){
    console.log("Armstrong number")
}else{
    console.log("not an armstrong number")
}