// const Person= require("./Basic7")

let day=' sunday ';
console.log(day.length);//8
console.log(day.slice(0,4));// sun

console.log(day[1]);//u

let splitDay=day.split("n");
console.log(splitDay[0]);//su
console.log(splitDay[1]);//day

console.log(splitDay[1].length);//4
console.log(splitDay[1].trim().length);//3

let date="23";//string
let date2="30";//string
let diff=parseInt(date2)-parseInt(date);
console.log(diff);//7

diff.toString()//convert back to integer to string

//concat use +
let newDay=day+"is Funday"
console.log(newDay);

let dd=newDay.indexOf("day")
console.log(dd);//4

let dd1=newDay.indexOf("day",5)//start from 5th index to search "day"
console.log(dd1);//14


//no of day word in sentence
let count1=0
while(newDay!==-1)
{
    count1++
    dd=newDay.indexOf("day",dd+1)
}
console.log(count1);//2


// let person=new Person("Abhishek", "K")
// console.log(person.fullName())