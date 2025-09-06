# 📦 Vec & Option (Rust-inspired Data Structures in TypeScript)

This project implements **Rust-like data structures** in **TypeScript**:

- `Vec<T>` → a safe, immutable/mutable wrapper over arrays  
- `Option<T>` → safe handling of `null` and `undefined`  

It’s a lightweight functional-style library for safer collection handling.

---

## 🚀 Features

### `Option<T>`
- ✅ `some(value)` → wrap a value  
- ✅ `none()` → represent no value  
- ✅ `from(value | null | undefined)` → safely wrap nullable values  
- ✅ `map(fn)` → transform if value exists  
- ✅ `unwrapOr(defaultValue)` → fallback value  
- ✅ `match(someFn, noneFn)` → pattern matching  

### `Vec<T>`
- ✅ `new(...items)` → create new vector  
- ✅ `from(array)` → convert array  
- ✅ `push()` & `pushMut()` → immutable/mutable push  
- ✅ `pop()` & `popWithNewVec()` → safe popping  
- ✅ `map`, `filter`, `reduce`, `flatMap`  
- ✅ `find`, `includes` with custom comparator  
- ✅ `head`, `tail`, `last` (all return `Option<T>`)  
- ✅ `concat`, `append`, `slice`, `reverse`  
- ✅ Iterable (`for..of` supported)  

---

## 📦 Installation

Clone or copy the `vector.ts` file into your TypeScript project:


src/
└── vector.ts

```ts
Then import it:

import Vec from "./vector";
```
## 📖 Usage
# Option Example
```ts
import { Option } from "./vector";

const maybe = Option.some(42);
console.log(Option.unwrapOr(maybe, 0)); // 42

const none = Option.none<number>();
console.log(Option.unwrapOr(none, 0)); // 0

Option.match(maybe,
  (v) => console.log("Some:", v),
  () => console.log("None")
);
```
# Vec Example
```ts
import Vec from "./vector";

let numbers = Vec.new(1, 2, 3);

// Immutable push
numbers = numbers.push(4);
console.log(numbers); // Vec [1, 2, 3, 4]

// Mutable push
numbers.pushMut(5);
console.log(numbers); // Vec [1, 2, 3, 4, 5]

// Safe access
console.log(numbers.getSafe(2)); // { some: true, value: 3 }
console.log(numbers.getSafe(99)); // { some: false }

// Head & Tail
console.log(numbers.head()); // { some: true, value: 1 }
console.log(numbers.tail()); // Some(Vec [2, 3, 4, 5])

// Map
const doubled = numbers.map(x => x * 2);
console.log(doubled); // Vec [2, 4, 6, 8, 10]

// Find
console.log(numbers.find(x => x > 3)); // { some: true, value: 4 }
```

## Options
```ts

export type { Option as OptionType };
export { Option };
export default Vec;
```
## 🌟 Why?

This library brings Rust’s Option & Vec semantics into TypeScript, making code:

Safer against null/undefined errors

More functional (immutable methods)

Easier to reason about

## 📜 License
```yaml
MIT License — free to use, modify, and distribute.
---
```
