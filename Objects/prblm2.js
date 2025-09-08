sentence = "hello hai hello hai world"

//display the word count of each word {key : value}

sentence = sentence.split(" "); 
console.log(sentence)


let newone = {}
sentence.forEach((value)=>{
    if(value in newone){
        newone[value] = newone[value] + 1
    }else{
        newone[value] = 1
    }
})

console.log(newone)
 


