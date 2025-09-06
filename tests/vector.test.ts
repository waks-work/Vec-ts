import { describe, expect, it } from "vitest";
import Vec from "./vector";

// --- Option type helpers imported from vector.ts ---
type Option<T> =
  | { some: true; value: T }
  | { some: false };

const Option = {
  some: <T>(value: T): Option<T> => ({ some: true, value }),
  none: <T>(): Option<T> => ({ some: false }),
  from: <T>(value: T | null | undefined): Option<T> =>
    value == null ? Option.none<T>() : Option.some(value),
  map: <T, U>(opt: Option<T>, fn: (x: T) => U): Option<U> =>
    opt.some ? Option.some(fn(opt.value)) : Option.none(),
  unwrapOr: <T>(opt: Option<T>, defaultValue: T): T =>
    opt.some ? opt.value : defaultValue,
  match: <T, R>(opt: Option<T>, onSome: (x: T) => R, onNone: () => R): R =>
    opt.some ? onSome(opt.value) : onNone(),
};

// ----------------- Option Tests -----------------
describe("Option", () => {
  it("creates some and none", () => {
    const s = Option.some(42);
    const n = Option.none<number>();

    expect(s.some).toBe(true);
    if (s.some) expect(s.value).toBe(42);

    expect(n.some).toBe(false);
  });

  it("unwrapOr returns value or default", () => {
    const s = Option.some("hello");
    const n = Option.none<string>();

    expect(Option.unwrapOr(s, "default")).toBe("hello");
    expect(Option.unwrapOr(n, "default")).toBe("default");
  });

  it("map transforms some, leaves none unchanged", () => {
    const s = Option.some(2);
    const n = Option.none<number>();

    const mappedS = Option.map(s, (x) => x * 3);
    const mappedN = Option.map(n, (x) => x * 3);

    if (mappedS.some) expect(mappedS.value).toBe(6);
    expect(mappedN.some).toBe(false);
  });

  it("match handles some and none correctly", () => {
    const s = Option.some("TS");
    const n = Option.none<string>();

    const sRes = Option.match(s, (v) => `Some(${v})`, () => "None");
    const nRes = Option.match(n, (v) => `Some(${v})`, () => "None");

    expect(sRes).toBe("Some(TS)");
    expect(nRes).toBe("None");
  });
});

// ----------------- Vec Tests -----------------
describe("Vec", () => {
  it("creates new Vec and checks length", () => {
    const v = Vec.new(1, 2, 3);
    expect(v.len()).toBe(3);
    expect(v.isEmpty()).toBe(false);
  });

  it("handles push and pushMut", () => {
    let v = Vec.new(1, 2);
    v = v.push(3);
    expect(v.len()).toBe(3);

    const v2 = Vec.new<number>();
    v2.pushMut(10);
    expect(v2.len()).toBe(1);
  });

  it("handles pop and popWithNewVec", () => {
    const v = Vec.new(1, 2, 3);
    const popped = v.pop();
    if (popped.some) {
      expect(popped.value.len()).toBe(2);
    }

    const poppedWithVal = v.popWithNewVec();
    expect(poppedWithVal.some).toBe(true);
    if (poppedWithVal.some) {
      const [val, newVec] = poppedWithVal.value;
      expect(val).toBe(3);
      expect(newVec.len()).toBe(2);
    }
  });

  it("supports head, tail, last", () => {
    const v = Vec.new(1, 2, 3);

    const head = v.head();
    if (head.some) expect(head.value).toBe(1);

    const tail = v.tail();
    if (tail.some) expect(tail.value.len()).toBe(2);

    const last = v.last();
    if (last.some) expect(last.value).toBe(3);
  });

  it("handles map, filter, reduce", () => {
    const v = Vec.new(1, 2, 3, 4);

    const mapped = v.map((x) => x * 2);
    expect(mapped.includes(8)).toBe(true);

    const filtered = v.filter((x) => x % 2 === 0);
    expect(filtered.len()).toBe(2);

    const reduced = v.reduce(0, (acc, x) => acc + x);
    expect(reduced).toBe(10);
  });

  it("finds values safely", () => {
    const v = Vec.new("a", "b", "c");
    const found = v.find((x) => x === "b");
    if (found.some) expect(found.value).toBe("b");

    const notFound = v.find((x) => x === "z");
    expect(notFound.some).toBe(false);
  });

  it("concats, appends, reverses", () => {
    const v1 = Vec.new(1, 2);
    const v2 = Vec.new(3, 4);

    const appended = v1.append(v2);
    expect(appended.len()).toBe(4);

    const concatted = v1.concat(v2, Vec.new(5, 6));
    expect(concatted.len()).toBe(6);

    const reversed = concatted.reverse();
    const head = reversed.head();
    if (head.some) expect(head.value).toBe(6);
  });

  it("handles slice and flatMap", () => {
    const v = Vec.new(1, 2, 3, 4);

    const sliced = v.slice(1, 3);
    expect(sliced.len()).toBe(2);
    expect(sliced.includes(2)).toBe(true);

    const flatMapped = v.flatMap((x) => Vec.new(x, x * 10));
    expect(flatMapped.len()).toBe(8);
    expect(flatMapped.includes(10)).toBe(true);
  });
});
