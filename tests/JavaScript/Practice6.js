const { TIMEOUT } = require("node:dns");

const config={
    base:"https://",
    browser: "chromium",
    TIMEOUT: 3000
}

console.log(config.base);
console.log(config['TIMEOUT'])

config.headless="true";//Add

console.log(config);

delete config.browser; //delete

console.log(config);//{ base: 'https://', TIMEOUT: 3000, headless: 'true' }

console.log("**************")
console.log(Object.keys(config));//[ 'base', 'TIMEOUT', 'headless' ]
console.log(Object.values(config));//[ 'https://', 3000, 'true' ]
console.log(Object.entries(config));//[ [ 'base', 'https://' ], [ 'TIMEOUT', 3000 ], [ 'headless', 'true' ] ]
console.log(Object.freeze(config));//make object immutable
console.log(Object.keys(config).length);//3

//object--> json string
console.log(JSON.stringify(config,null,2));

//json string to object
JSON.parse(config);


