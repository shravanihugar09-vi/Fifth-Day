let a = 10;
let b = 20;
let temp;

temp = a;
a = b;
b = temp;

console.log("a = " + a);
console.log("b = " + b);

a = a + b;
b = a - b;
a = a - b;

console.log("a = " + a);
console.log("b = " + b);

