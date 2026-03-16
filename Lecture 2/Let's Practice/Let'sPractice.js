// Ans 1

// if (num % 5 === 0){
//     console.log(num, "is a Multiple of  5");
// }
// else{
//     console.log(num, "is NOT a Multiple Of 5");
// }

// Ans 2 JS Program
let score = prompt("Enter your score (0-100): ");
let grade;

if(score >= 90 && score <= 100){
    grade = "A";
}
else if(score >= 70 && score <= 79){
grade ="B";
}
else if(score >= 60 && score <= 69){
    grade = "C";
}
else if(score >= 50 && score <= 59){
    grade = "D";
}
else if(score => 0 && score <= 49 ){
    grade = "F";
}
console.log("According to your scores, your grade was: " ,grade);