let m=Array(5);
var a=new Array(20,30,56,67,70);

let marks=[23,46,75,89,20];
console.log(marks);

console.log(marks[2])//75
marks[3]=75;
console.log(marks);//[ 23, 46, 75, 75, 20 ]

console.log(marks.length)//5

//add value at last
marks.push(145);
console.log(marks);//[ 23, 46, 75, 75, 20, 145 ]

// add value at start
marks.unshift(90);
console.log(marks);//[90, 23,  46, 75, 75, 20, 145]

//delete last no at end
marks.pop()
console.log(marks);//[ 90, 23, 46, 75, 75, 20 ]

//value in the array index
console.log(marks.indexOf(46));//2

//value is present in array or not
console.log(marks.includes(100));//false

//create sub array from main array
submarks = marks.slice(2,5);
console.log(submarks);//[ 46, 75, 75 ]


// for(let i=0; i<marks.length; i++)
// {
//     console.log(marks[i])//print all no 1 by 1

// }

// console.log("***************")

let sum=0
for(let j=0; j<marks.length; j++)
{
    sum=sum+marks[j];
}
console.log(sum)//329

//reduce function
let total=marks.reduce((sum,mark)=>sum+mark,0)
console.log(total);//329

//filter function
let evenNumber= marks.filter(marks=>marks%2==0);
console.log(evenNumber);//[ 90, 46, 20 ]

//Map function
let mapedArray=marks.map(marks=>marks+3)
console.log(mapedArray);//[ 93, 26, 49, 78, 78, 23 ]

let totalValue=mapedArray.reduce((sum,val)=>sum+val,0)
console.log(totalValue);//347

//sort--string assending
let fruits=[ "Mango","Apple", "Banana", "Guava",]
fruits.sort(); //only sort the string
console.log(fruits);//[ 'Apple', 'Banana', 'Guava', 'Mango' ]

//sort--string desending
console.log(fruits.reverse());//[ 'Mango', 'Guava', 'Banana', 'Apple' ]


//sort--number assending
console.log(marks);//[ 90, 23, 46, 75, 75, 20 ]
console.log(marks.sort((a,b)=>a-b));//[ 20, 23, 46, 75, 75, 90 ]


//sort--number assending
console.log(marks.sort((a,b)=> b-a));//[ 90, 75, 75, 46, 23, 20 ]

 





