console.log("Hello World");

//Variable --var , let, const--ES6 JS engine update
let a=4;
console.log(a);
console.log(typeof(a));//number

let b=234.56;
console.log(typeof(b));//number

let c="Abhishek";
console.log(typeof(c));//String

let req=true;
console.log(typeof(req));//boolean

let r=null;
console.log(typeof(r));//object


console.log(!req);//false

//we cannot redeclare variable with let KW but possible with var
let d="Abhi"
d=(a+b);
console.log(d);//reassigning is allowed with let
//var allows redeclaration, let does not
//var x = 10;
//var x = 20; // ✅ allowed
//let x = 10;
//let x = 20; // ❌ error
//let is block-scoped, var is function-scoped
//var=> redeclare n reassign is allowed but let=> only reassign allowed

const x = 10;

//const x = 20; // ❌ error (redeclare not allowed)
//x = 30;       // ❌ error (reassign not allowed)
console.log(x);
//var → anything goes 😅 global level /functional level
//let → change allowed global level outside block{}
//const → fixed identity 🔒


