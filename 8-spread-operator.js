// 8) Spread Operator (...)
const base = [1, 2, 3];
const extended = [...base, 4, 5];     // array spread
const a = { x: 1, y: 2 };
const b = { y: 9, z: 3 };
const merged = { ...a, ...b };        // object spread (b overrides y)
console.log({ extended, merged });
