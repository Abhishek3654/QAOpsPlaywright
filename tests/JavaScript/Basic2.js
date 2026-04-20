const a=true;
if(!a)
{
    console.log("Condition true")
}
else
{
    console.log(a)//true -- value not changed
    console.log("Condition false")
}


let i=1
while(i<10)
{
    i++;
    console.log(i);
}

let n=20
do
{
     n++;
}while(n>25);
console.log(n);

let k=1;
for(let k=1; k<=10; k++)
{
    console.log(k)
}

console.log("*********************")


for(let y=1; y<=100; y++)
    {
        if(y%2==0 && y%5==0)
        {
            console.log(y);
            if(y==50)
                break;
        }
    }
