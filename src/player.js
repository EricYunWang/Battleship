import { Gameboard } from "./gameBoard.js";

export class Player{
    constructor(name = "Player"){
        this.name = name;
        this.board = new Gameboard();
    }
    attack(enemyBoard, coord){
        return enemyBoard.receiveAttack(coord);
    }
}

export class ComputerPlayer extends Player{
    constructor(name = "Computer"){
        super(name);
        this.usedMove = new Set();
    }
    randomAttack(enemyBoard){
        let key, coord, row, col;
        do{
            row = Math.floor(Math.random() * 10);
            col = Math.floor(Math.random() * 10);
            key = `${row},${col}`;
            if(this.usedMove.has(key)== true){
                console.log(key);
            }
        } while (this.usedMove.has(key));
        
        this.usedMove.add(key);
        console.log(this.usedMove);
        coord = [row, col];
        return this.attack(enemyBoard, coord);
    }
}