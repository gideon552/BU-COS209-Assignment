// 5) Destructuring (objects & arrays)
const user = { id: 7, tag: "bigwolf", stats: { kd: 2.3, a: 5 } };
const { tag, stats: { kd } } = user;      // nested object destructuring
const coords = [10, 20, 30];
const [x, , z] = coords;                   // skip middle value
console.log({ tag, kd, x, z });
