// 4) Array Methods (map, filter, reduce, find)
const nums = [1, 2, 3, 4, 5];
const doubled = nums.map(n => n * 2);
const evens = nums.filter(n => n % 2 === 0);
const sum = nums.reduce((acc, n) => acc + n, 0);
const firstGt3 = nums.find(n => n > 3);
console.log({ doubled, evens, sum, firstGt3 });
