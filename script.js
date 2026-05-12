let user = {
  name: "John",
  years: 30
}
let {name, years: age, isAdmin = false} = user;

console.log(name); // John
console.log(age); // 30
console.log(isAdmin); // false 

let ourPlanetName = "Earth";
let currentUserName = "John";
console.log(ourPlanetName); // Earth
console.log(currentUserName); // John   

let phrase = "Hello"

if (true) {
  let user = "John";
  function sayHi() {
    alert(`${phrase}, ${user}`)
  }
}

sayHi() // Uncaught ReferenceError: sayHi is not defined because sayHi is defined inside the if block and is not accessible outside of it.

let user={}
user.name = "John";
user.surname = "Smith";
user.name = "Pete";
delete user.name;
console.log(user); // {surname: "Smith"}

const user = {
  name: "John"
}

// does it work?
user.name = "Pete" // Yes, it works. The const keyword prevents reassignment of the variable itself, but it does not make the object immutable. You can still modify the properties of the object.
console.log(user.name); // Pete

let salaries = {
  Fred: 100,
  Ted: 160,
  Ghaith: 130
}
let sum = 0;
for (let key in salaries) {
  sum += salaries[key];
}
console.log(sum); // 390

let result = ( a+b < 4 ) ? 'Below' : 'Over';
console.log(result); // Below

let message = (login == 'Employee') ? 'Hello' :
  (login == 'Director') ? 'Greetings' :
  (login == '') ? 'No login' : '';
console.log(message); // Hello, Greetings, No login, or '' depending on the value of login


