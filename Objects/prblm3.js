let employeeDetail = { name: "Athul", age: 24, designation: "React Developer", Location: "Kochi", isPresent: null, languagesKnown: ["malayalam", "tamil"] }

// print all keys

   console.log(Object.keys(employeeDetail))

//add a new key value pair salary = age * 1000

    employeeDetail['salary']= employeeDetail['age'] * 1000
    console.log(employeeDetail)

// neeed to update the ispresent = true

    employeeDetail['isPresent'] = true
    console.log(employeeDetail)

//need to add english to languagesKnown

    employeeDetail.languagesKnown.push("english")
    console.log(employeeDetail)