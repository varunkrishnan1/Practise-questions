let num = 121;
let og = num;
let rev = '';

while(num>0){
    let digit = num % 10;
    rev = rev + digit;
    num = Math.floor(num/10) 
}
if(rev==og){
    console.log(og, "is a palindrome")
}else{
    console.log(og , "is not a palindrome")
}