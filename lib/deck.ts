type Persist = {
  order: number[];
  pos: number;
};

const STORAGE_KEY = 'pictionary_deck_v1';

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export class Deck {
  private order: number[] = [];
  private pos = 0;
  private size: number;

  constructor(size: number) {
    this.size = size;
    this.loadOrInit();
  }

  private makeOrder() {
    this.order = shuffle(Array.from({ length: this.size }, (_, i) => i));
    this.pos = 0;
    this.save();
  }

  private save() {
    if (typeof window === 'undefined') return;
    const p: Persist = { order: this.order, pos: this.pos };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
    } catch (e) {
      // ignore
    }
  }

  private loadOrInit() {
    if (typeof window === 'undefined') {
      // server-side: prepare default order
      this.order = Array.from({ length: this.size }, (_, i) => i);
      return;
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return this.makeOrder();
      const parsed: Persist = JSON.parse(raw);
      // If size changed, reset
      if (!parsed || !Array.isArray(parsed.order) || parsed.order.length !== this.size) {
        return this.makeOrder();
      }
      this.order = parsed.order;
      this.pos = parsed.pos ?? 0;
    } catch (e) {
      this.makeOrder();
    }
  }

  draw(): number | null {
    if (this.pos >= this.order.length) return null;
    const idx = this.order[this.pos];
    this.pos++;
    this.save();
    return idx;
  }

  drawMatching(predicate: (idx: number) => boolean): number | null {
    if (this.pos >= this.order.length) return null;
    let found: number | null = null;
    // scan forward from current pos
    for (let i = this.pos; i < this.order.length; i++) {
      const idx = this.order[i];
      if (predicate(idx)) {
        found = idx;
        // advance pos to the element after the found one
        this.pos = i + 1;
        break;
      }
    }
    this.save();
    return found;
  }

  remaining(): number {
    return Math.max(0, this.order.length - this.pos);
  }

  reset() {
    this.makeOrder();
  }

  peekNext(): number | null {
    if (this.pos >= this.order.length) return null;
    return this.order[this.pos];
  }
}
