//Rest parameter (....rest)

function sum(...numbers)
{
    return numbers.reduce((total,n )=>total+n,0)

}
console.log(sum(2,3,4,5));//14

function show(first, ...others)
{
    console.log(first);//A
    console.log(others);//[ 'B', 'C' ]
}
show("A","B","C")

//Spread Operator

const arr=[1,2,3];
console.log(...arr);//1 2 3
const arr2 =[4,5,6];
console.log(...arr,...arr2);//1 2 3 4 5 6
//Rest → “gather everything” 🧺
// Spread → “scatter everything” 💥


//CallBack Function--callback is a function passed as an argument to
//  another function, to be executed after something happens.
function executeTest(testName, callback) {
 console.log(`Starting: ${testName}`);
 callback();
}
executeTest('Login Test', () => {
 console.log('Test completed!');
});



function greet(name, callback)
{
    console.log(`Hello ${name}`); //Hello Abhi
    callback();
}
function sayBye()
{
    console.log("Goodbye"); //Goodbye
}
greet("Abhi", sayBye);


function lunch(menu, callback)
{
    console.log(`Today we have ${menu}`);
    callback()
}
function item()
{
    console.log("Hi");
}
lunch("Misal",item)

function Company(company, callback)
{
    console.log(`MNC ${company}`);
    callback()
}
function MNC()
{
    console.log("IT")
}
Company("TCS",MNC)