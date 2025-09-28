// 3) Variables (let/const)
let counter = 0;        // block-scoped, re-assignable
const PI = 3.14159;     // block-scoped, NOT re-assignable
counter += 1;
console.log({ counter, PI });
