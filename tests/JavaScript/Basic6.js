//Object in collectin properties
let person={
    firstName:'Tim',
    lastName:'Cook',
    fullName: function()
    {
        return `${this.firstName} ${this.lastName}`;
    }
}

console.log(person.firstName);
console.log(person["lastName"]);
console.log(person.fullName());

person.firstName="Abhi";
console.log(person.firstName);

//add prop
person.gender="Male";
console.log(person);//{ firstName: 'Abhi', lastName: 'Cook', gender: 'Male' }

//delete prop
delete person.gender
console.log(person);//{ firstName: 'Abhi', lastName: 'Cook' }

//check prop in object--use in
console.log("gender" in person);//false

//print all value of object using enhance for loop
for(let k in person)
{
    console.log(person[k])
}
