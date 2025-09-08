let object1 = { name: "Varun", Age: 21, Mathsmark: 50, Englishmark: 40 } //main array 

console.log(object1.Mathsmark) //using dot notation

console.log(object1['Mathsmark']) // using bracket 

let { Age } = object1 //using object de-structuring
console.log(Age)


//Checking if chemistry is there in the array as key 

if ('Age' in object1) {  //in property
    console.log("yes")
} else {
    console.log("no")
}


// using hasOwnProperty
console.log(object1.hasOwnProperty('Age'))


//Now we can add another key-value pairs to the existing object . There are 3-4 ways .

//using dot notation
object1.Chemistry = 45
console.log(object1)


//Using brackets 
object1['Science'] = 35 
console.log(object1)


//using object , this is a built in object in js . We call it as "Object"

Object.assign(object1,{Total : 100})
console.log(object1)

//Now need to print all keys inside the object 

console.log(Object.keys(object1))

//Now need to print all values inside the object 

console.log(Object.values(object1))

//convert an object array into arrays

console.log(Object.entries(object1))

//delete a key-value pair

delete object1.Age
console.log(object1)

