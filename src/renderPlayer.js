import { Ship } from "./ship.js";

const playerBoard = document.getElementById("player-grid");

export function renderPlayer(player){
    player.board.placeShip(2,[0,0], "v");
    player.board.placeShip(5,[2,3], "h");
    playerBoard.innerHTML = '';
    for(let i = 0; i < 10; i++){
        for(let j = 0; j < 10; j++){
            const cell = document.createElement('div');
            cell.classList.add("cell");
            cell.dataset.x = i;
            cell.dataset.y = j;
            if(player.board.map[i][j] instanceof Ship){
                cell.classList.add('ship');
            }
            playerBoard.appendChild(cell);
        }
    }
}