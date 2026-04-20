const results = [
 { name: 'Login', status: 'PASS', duration: 1200 },
 { name: 'Register', status: 'FAIL', duration: 3400 },
 { name: 'Checkout', status: 'PASS', duration: 2100 },
];
// map — transform each item
const names = results.map(r => r.name);
console.log(names);// ['Login', 'Register', 'Checkout']

const status =results.map(r=>r.status);
console.log(status)//[ 'PASS', 'FAIL', 'PASS' ]

// filter — keep matching items
const failures = results.filter(r => r.status === 'FAIL');
console.log(failures);//[ { name: 'Register', status: 'FAIL', duration: 3400 } ]

// find — first matching item
const slow = results.find(r => r.duration > 2000);
console.log(slow);// { name: 'Register', status: 'FAIL', duration: 3400 }

// every — all match?
const allPassed = results.every(r => r.status === 'PASS'); 
console.log(allPassed);// false

// some — any match?
const anyFailed = results.some(r => r.status === 'FAIL'); 
console.log(anyFailed);// true

// reduce — accumulate a value
const totalTime = results.reduce((sum, r) => sum + r.duration, 0);
console.log(totalTime);// 6700
