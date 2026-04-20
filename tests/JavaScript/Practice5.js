
const tests=["smoke", "e2e", "regression"];

console.log(tests[2]);//regression
console.log(tests.length);//3
console.log(tests.at(-1));//regression --last

tests[1]="sanity"; //replace
console.log(tests);//[ 'smoke', 'sanity', 'regression' ]

tests.push("api");
console.log(tests);//[ 'smoke', 'sanity', 'regression', "api" ]

tests.unshift("UI");
console.log(tests);//[ "UI", 'smoke', 'sanity', 'regression', "api" ]

tests.pop(tests);
console.log(tests);//[ "UI", 'smoke', 'sanity', 'regression']

tests.shift(tests);
console.log(tests);//['smoke', 'sanity', 'regression']
console.log("*************")
tests.slice(1, 1);
console.log(tests);

tests.slice(1,0,"new");
console.log(tests);

console.log(tests.indexOf("e2e")) -1
console.log(tests.includes("sanity")); //true



