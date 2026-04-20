import { da } from "@faker-js/faker";

let msg1: string="Hello";
msg1="Abhi";// correct
// msg1=0;--- error

let numb:number=4456;

let n:number[]=[1,2,3];

let data: any=[1,2,3];
data=42;//Accept any datatype here

console.log(msg1);
console.log(numb);
console.log(n);
console.log(data);

function add(a:number,b:number):number
{
    return a+b;
}

console.log(add(3,4));

let user:{name:string, age:number}={ name: "Ab", age:24};

