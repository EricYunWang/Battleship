import { Gameboard } from "./gameBoard.js";

test('123 length', () => {
    const b = new Gameboard();
    b.placeShip(4, [0,0], "h");
    b.receiveAttack([0,0]);
    b.receiveAttack([0,1]);
    b.receiveAttack([0,2]);
    b.receiveAttack([0,3]);
    
    
    expect(b.allShipSunk()).toBe(true);
});