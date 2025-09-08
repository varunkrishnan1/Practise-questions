const prime = (num) => {
    if(num<=1){
        console.log("not a prime number")
        return;
    }

    for(i=2; i<num; i++){
        if(num%2==0){
            console.log("Not a prime number")
            return;
        }
    }

    console.log(num,"is a prime number")
}

prime(19)
