type Option<T> = {
  some: true;
  value: T;
} | {
  some: false;
};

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

class Vec<T> {
  private data: T[];

  private constructor(elements: T[] = []) {
    this.data = [...elements];
  }

  static new<T>(...elements: T[]): Vec<T> {
    return new Vec(elements);
  }

  static from<T>(arr: T[]): Vec<T> {
    return new Vec(arr);
  }

  get(index: number): T | undefined {
    return this.data[index];
  }

  getSafe(index: number): Option<T> {
    if (index >= 0 && index < this.data.length) {
      return Option.some(this.data[index]);
    }
    return Option.none();
  }

  len(): number {
    return this.data.length;
  }

  isEmpty(): boolean {
    return this.data.length === 0;
  }

  *[Symbol.iterator](): Iterator<T> {
    for (const item of this.data) {
      yield item;
    }
  }

  push(value: T): Vec<T> {
    return new Vec([...this.data, value]);
  }

  pushMut(value: T): void {
    this.data.push(value);
  }

  pop(): Option<Vec<T>> {
    if (this.isEmpty()) {
      return Option.none();
    }
    return Option.some(new Vec(this.data.slice(0, -1)));
  }

  popWithNewVec(): Option<[T, Vec<T>]> {
    if (this.isEmpty()) {
      return Option.none();
    }
    const poppedValue = this.data[this.data.length - 1];
    return Option.some([poppedValue, new Vec(this.data.slice(0, -1))]);
  }

  append(other: Vec<T>): Vec<T> {
    return new Vec([...this.data, ...other.data]);
  }

  map<U>(fn: (item: T) => U): Vec<U> {
    return new Vec(this.data.map(fn));
  }

  filter(fn: (item: T) => boolean): Vec<T> {
    return new Vec(this.data.filter(fn));
  }

  reduce<U>(initial: U, fn: (acc: U, item: T) => U): U {
    return this.data.reduce(fn, initial);
  }

  find(predicate: (item: T) => boolean): Option<T> {
    const result = this.data.find(predicate);
    return Option.from(result);
  }

  includes(value: T): boolean;
  includes(value: T, comparer?: (a: T, b: T) => boolean): boolean;
  includes(value: T, comparer?: (a: T, b: T) => boolean): boolean {
    if (comparer) {
      return this.data.some((item) => comparer(item, value));
    }
    return this.data.includes(value);
  }

  concat(...others: Vec<T>[]): Vec<T> {
    return others.reduce((acc, vec) => acc.append(vec), this);
  }

  slice(start?: number, end?: number): Vec<T> {
    return new Vec(this.data.slice(start, end));
  }

  head(): Option<T> {
    return this.getSafe(0);
  }

  tail(): Option<Vec<T>> {
    return this.len() > 1 ? Option.some(this.slice(1)) : Option.none();
  }

  last(): Option<T> {
    return this.getSafe(this.data.length - 1);
  }

  reverse(): Vec<T> {
    return new Vec([...this.data].reverse());
  }

  flatMap<U>(fn: (item: T) => Vec<U>): Vec<U> {
    const result: U[] = [];
    for (const item of this.data) {
      const vec = fn(item);
      result.push(...vec.data);
    }
    return new Vec(result);
  }
}

export default Vec;
