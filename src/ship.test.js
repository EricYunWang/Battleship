import { Ship } from "./ship.js";

test('123 length', () => {
  expect(new Ship(2).length).toBe(2);
});

test('123 length', () => {
    let s = new Ship(2);
    s.hit();
    expect(s.hits).toBe(1);
});
test('123 length', () => {
    let s = new Ship(1);
    s.hit();
    s.hit();
    expect(s.isSunk()).toBe(true);
});
