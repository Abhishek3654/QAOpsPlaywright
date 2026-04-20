
//1 function with name
function add(a,b)
{
   return a+b
}

let sum=add(2,3); //call the function
console.log(sum);


//2 Anyonymus function--do not have name
let sumOfInteger=function(c,d)
{
    return c+d;
}
console.log(sumOfInteger(10,20));

//3 Arrow function
const sumOfIntegers = (c, d) => c + d;

console.log(sumOfIntegers(10, 20));
