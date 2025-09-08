// [ no, name, English, Math, Science, Attendance, ExtraCurricular ]

student_data = [
  [1, "Anu", 78, 85, 88, 180, 40],
  [2, "Binu", 65, 70, 75, 170, 30],
  [3, "Charu", 90, 95, 92, 190, 50],
  [4, "Deepu", 55, 60, 58, 160, 20],
  [5, "Esha", 82, 80, 85, 175, 35],
  [6, "Faisal", 72, 68, 70, 165, 25],
  [7, "Gopu", 88, 92, 90, 185, 45],
  [8, "Hari", 60, 55, 65, 155, 15],
];




// 1️⃣ Find student with highest total marks (English + Math + Science)
let new_array = student_data.reduce((pre,curr)=>{
    return  pre[2] + pre[3] + pre[4] > curr[2] + curr[3] + curr[4] ? pre : curr
})
console.log("Top student is ",new_array[1])


// 2️⃣ Find student with lowest attendance 

let low_attendance = student_data.reduce((pre,curr)=>pre[5]<curr[5] ? pre: curr)
console.log(low_attendance[1])


// 3️⃣ List students who scored more than 80 in English 

let high_eng = student_data.filter((value)=>value[2]>80)
.map((value1)=>value1[1])
console.log(high_eng)



// 4️⃣ Sort students by Math marks in ascending order 
let soretd = student_data.sort((a,b)=>a[3]-b[3])
console.log(soretd)




// 5️⃣ Check if any student has extra-curricular score > 45 
let extra = student_data.some((value)=>value[6]>45)
console.log(extra)





// 6️⃣ List all students who scored below 60 in any subject 
let scored_60 = student_data.filter((value)=>value[2] <60 || value[3] <60 || value[4] <60)
.map((value2)=>value2[1])
console.log(scored_60)




// 7️⃣ Sort students by total attendance descending :- 

let soretdarray = student_data.sort((a,b)=>b[5]-a[5])
console.log(soretdarray)





// 8️⃣ Print details of student named 'Charu' :-
let charu = student_data.find((value)=>value[1]=="Charu")
console.log(charu)






// 9️⃣ Calculate total marks scored by all students in Science :-

let new_array2 = student_data.map((value)=>value[4])
let sum1 = new_array2.reduce((pre,curr)=>pre+curr)
console.log(sum1)



// 🔟 Count students who have attendance more than 170 :-


let attend = student_data.filter((value)=>value[5]>170)
console.log("count: ",attend.length)