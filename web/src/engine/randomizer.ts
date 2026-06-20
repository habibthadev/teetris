import { ALL_TYPES } from './tetrominos';
import type { TetrominoType } from './tetrominos';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const ai = a[i];
    const aj = a[j];
    if (ai !== undefined && aj !== undefined) {
      a[i] = aj;
      a[j] = ai;
    }
  }
  return a;
}

function generateBag(): TetrominoType[] {
  return shuffle([...ALL_TYPES]);
}

export type Bag = TetrominoType[];

export function createInitialBag(): Bag {
  return [...generateBag(), ...generateBag()];
}

export function drawFromBag(bag: Bag): { piece: TetrominoType; bag: Bag } {
  const next = bag.length < 3 ? [...bag, ...generateBag()] : [...bag];
  const piece = next[0];
  if (!piece) {
    const refilled = generateBag();
    return { piece: refilled[0]!, bag: refilled.slice(1) };
  }
  return { piece, bag: next.slice(1) };
}

export function peekBag(bag: Bag, count: number): TetrominoType[] {
  let current = [...bag];
  const result: TetrominoType[] = [];
  while (result.length < count) {
    if (current.length === 0) {
      current = generateBag();
    }
    const item = current[0];
    if (item) {
      result.push(item);
      current = current.slice(1);
    }
  }
  return result;
}
