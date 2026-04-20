//String
const person=" Abhishek ";

let url=" https://www.google.com ";

console.log(person.trim());
console.log(url.trim());

console.log(url.toUpperCase());
console.log(url.toLowerCase());

console.log(url.includes("google"));
console.log(url.startsWith(" http"));
console.log(url.endsWith("com "));
console.log(url.replace("google", "amazon"));
let spli=url.split(":");
console.log(spli[1]);
let split1=url.split(".");
console.log(split1[1]);
console.log(split1[2]);
console.log(url.slice(9, url.length-1))

let name="Abhi";
console.log(`Hello ${name}`);

let msg = `This is line 1
This is line 2
This is line 3`;

console.log(msg);//no need of new line

const code=200;

if(code===200)
{
    console.log("Yes")
}
else{
    console.log("No")
}

for(let i=0; i<=10; i++)
{
    console.log(i)
}

i=1;
while(i<10)
{
    i++;
    console.log(i)
}

do{
    console.log(i)
}while(i!=10)