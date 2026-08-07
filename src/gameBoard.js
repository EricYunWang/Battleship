import { Ship } from "./ship.js";

export class Gameboard{
    constructor(){
        this.map = Array(10).fill(null).map(()=> Array(10).fill(null));
        this.ships = [];
        this.misses = [];
    }
    reset(){
        this.map = Array(10).fill(null).map(()=> Array(10).fill(null));
        this.ships = [];
        this.misses = [];
    }
    placeShip(length, coord, orient){
        const newShip = new Ship(length);
        const [x, y] = coord;
        if(orient === "h"){
            for(let i = 0; i < length; i++){
                if (x > 9 || (y+i) > 9 || this.map[x][y+i] !== null){
                    return false;
                }
            }
            for(let i = 0; i < length; i++){
                this.map[x][y+i] = newShip;
            }
        }
        if(orient === "v"){
            for(let i = 0; i < length; i++){
                if ((x+i) > 9 || y > 9 || this.map[x+i][y] !== null){
                    return false;
                }
            }
            for(let i = 0; i < length; i++){
                this.map[x+i][y] = newShip;
            }
        }
        this.ships.push(newShip);
        return true;
    }
    receiveAttack(coord){
        const [x, y] = coord;
        if(this.map[x][y] === null){
            this.map[x][y] = "x";
            this.misses.push(coord);
            return true;
        }
        else if(this.map[x][y] instanceof Ship){
            (this.map[x][y]).hit();
            this.map[x][y] = "h";
            return true;
        }
        else return false;
    }

    print(){
        console.log(this.map)
    }

    allShipSunk(){
        return this.ships.every(ship => ship.isSunk());
    }
}