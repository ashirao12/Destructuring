// const student ={
//     name : "Arslan ",
//     age: 20,
//     city:"Kamalia"
// }

// const {name : studentName  , age:studentAge ,city:studentCity ,course = "Frontend Developer" } = student

// console.log(studentName);
// console.log(studentAge);
// console.log(studentCity);
// console.log(course);

const User = {
    name :"Arslan",
    age:20,
    address:{
        city:"kamalia",
        province:"punjab",
        country:"Pakistan"
    }
}
const {name, age, address: {city,province,country}} = User
console.log(name);
console.log(age);
console.log(city);
console.log(province);
console.log(country);


