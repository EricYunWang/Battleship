export class Ship{
    constructor(length){
        this.length = length;
        this.hits = 0;
        this.sunk = false;
    }
    hit(){
        this.hits++;
        if(this.length <= this.hits){
            this.sunk = true;
        }
    }
    isSunk(){
        return this.sunk;
    }
}