//Function


function launchBrowser(name){
    console.log(`launching ${name}`);

}
launchBrowser("Chrome");


const login=function (username, password){
    console.log(`Logging as a ${username}`);
    console.log(`Logging as a ${password}`);
}

login("Admin", "Admin1234")

const add=(a,b)=>{
    return a+b};
    console.log(add(3,4));


const double=n=>n*4;
console.log(double(4));//16

const greet = nav=> `Hello, ${nav}!`;
console.log(greet("Abhi"));

const tests = [
    { name: "Google", url: "https://google.com" },
    { name: "YouTube", url: "https://youtube.com" },
    { name: "GitHub", url: "https://github.com" }
];

const url = tests.map(t => t.url);
console.log(url);//[ 'https://google.com', 'https://youtube.com', 'https://github.com' ]

//[{name,url}, {name,url}, {name,url}]
  //          ↓ map
    //  [url, url, url]

const results = [
    { test: "Login", status: "PASS" },
    { test: "Checkout", status: "FAIL" },
    { test: "Search", status: "FAIL" }
];

const failures = results.filter(r => r.status === 'FAIL');

console.log(failures);

//           [PASS, FAIL, FAIL]
        //       ↓ filter
    //           [FAIL, FAIL]
