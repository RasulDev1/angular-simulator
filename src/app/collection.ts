export class Collection<T> {
  private items: T[] = [];

  constructor(elem: T[] = []) {
    this.items = elem;
  }

  getAllElem(): T[] {
    return this.items;
  }

  getElem(i: number): T | undefined {
    return this.items[i];
  }

  clearCollection(): void {
    this.items = [];
  }

  deleteElem(i: number): void {
    if (i >= 0 && i < this.items.length) {
      this.items.splice(i, 1);
    }
  }

  replaceElem(i: number, newElem: T): void {
    if (i >= 0 && i < this.items.length) {
      this.items[i] = newElem;
    }
  }
}

const clashRoyaleUnits = new Collection<string>([
  'бандитка',
  'ведьма',
  'берсеркша',
  'принцесса',
  'императрица',
]);

const unitDamage = new Collection<number>([621, 216, 163, 269, 488]);

console.log(clashRoyaleUnits.getAllElem());
console.log(clashRoyaleUnits.getElem(1));

console.log(unitDamage.getAllElem());
console.log(unitDamage.getElem(2));