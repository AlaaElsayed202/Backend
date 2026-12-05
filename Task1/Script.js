// result 1

console.log(" \n --  result 1 -- \n");

let Num1 = 5;
let Num2 = 10;

console.log(`${Num1} + ${Num2} = ${Num1 + Num2}`);

console.log(`${Num1} * ${Num2} = ${Num1 * Num2}`);

console.log(`${Num1} - ${Num2} = ${Num1 - Num2}`);

// result 2
console.log(" \n --  result 2 -- \n");

let num1 = 10;
let num2 = 3;

let result = num1 / num2;

console.log(`floor ${num1} / ${num2} = ${Math.floor(result)}`);
console.log(`ceil ${num1} / ${num2} = ${Math.ceil(result)}`);
console.log(`round ${num1} / ${num2} = ${Math.round(result)}`);

// result 3
console.log(" \n --  result 3 -- \n");

let discount = 20;
let PriceAfterDiscount = 400;
let OriginalPrice = (PriceAfterDiscount * 100) / (100 - discount);

console.log(`OriginalPrice =  ${OriginalPrice}`);
