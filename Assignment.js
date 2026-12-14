
//Question1 : Create an array of at least 5 student objects
let student = [{
    name: "Oshola Michah",
    score: 96,
    department: "Electrical Engineering",
},
 {   name: "Tobi Iyiola",
    score: 82,
    department: "sociology",
 },

  {  name : "Jasmine francis",
    score : 62,
    department: "History",
  },

   { name : "Gabriel Kalu",
    score : 75,
    department: "Pharmacy",
   },

   { name: "Bolaji Lookman",
    score: 45,
    department: "Biochemistry"
   }
];

//Using conditional statements (if and else)
if(student[0].score >=50){
    console.log("passed")
}
else{
    console.log("failed")
}

if(student[1].score >=50){
    console.log("passed")
}
else{
    console.log("failed")
}

if(student[2].score >=50){
    console.log("passed")
}
else{
    console.log("failed")
}

if (student[3].score >=50){
    console.log("passed")
}
else{
    console.log("failed")
}

if (student[4].score >= 50){
   console.log("Passed")
}
else{
    console.log("failed")
}

//Using loops (for loop)

for(names= 0; names < student.length; names++){
console.log(student[names])
}

//Using Functions
 function calculateAverage (){
    let total = student.reduce((sum, students)=>{
        return sum + students.score;
    }, 0);
    return total / student.length
 }
 console.log(calculateAverage())


 function displayStudent(){
    let student = student.find((students)=>{
        return students.name === name;
    });
    console.log(student);
 }

 console.log("Jasmine francis")


//Using Array Methods
let passingStudents = student.filter((scores)=>{
    return scores.score > 50
})
console.log(passingStudents)

let studentName = student.map((names)=>{
    return names.name
})
console.log(studentName)

student.push({
    name: "Kayode Emmanuel"
})
console.log(student)

student.pop();
console.log(student)

student.unshift({
    name: "Tosin Jumoh"
});
console.log(student);

student.shift();
console.log(student)






