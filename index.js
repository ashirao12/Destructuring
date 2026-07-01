const student ={
    name : "Arslan ",
    age: 20,
    city:"Kamalia"
}

const {name : studentName  , age:studentAge ,city:studentCity ,course = "Frontend Developer" } = student

console.log(studentName);
console.log(studentAge);
console.log(studentCity);
console.log(course);
