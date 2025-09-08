const employeeAttendance = [
  { employee: "John", status: "Present" },
  { employee: "Mary", status: "Absent" },
  { employee: "John", status: "Present" },
  { employee: "Mary", status: "Present" },
  { employee: "Steve", status: "Present" },
  { employee: "Steve", status: "Absent" },
  { employee: "Mary", status: "Present" },
  { employee: "John", status: "Absent" },
];

// Question: Print how many days each employee was "Present".

const present = employeeAttendance.filter((value) => 
    value.status === "Present"
);


// let output = {}
// present.forEach((values)=>{
//     let name = values.employee;
//     if(name in output){
//         output[name] = output[name] + 1
        
//     }else{
//         output[name] = 1
//     }
// })
// console.log(output)

let output = {}
present.forEach((value)=>{
    let name = value.employee
    if(value.employee in output){
        output[name] = output[name] + 1;

    }else{
         output[name] = 1
    }
})

console.log(output)