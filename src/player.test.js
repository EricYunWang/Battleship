import { Gameboard } from "./gameBoard.js";
import { ComputerPlayer, Player } from "./player.js";

test('player', () => {
    const p1 = new Player();
    const p2 = new Player();
    p2.board.placeShip(2,[0,0], "v");

    expect(p1.attack(p2.board, [0,0])).toBe(true) ;
});

test('computerplayer', () => {
    const p1 = new ComputerPlayer();
    const p2 = new Player();
    p2.board.placeShip(9,[0,0], "v");

    expect(p1.randomAttack(p2.board)).toBe(true);
});
