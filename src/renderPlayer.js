import { Ship } from "./ship.js";
import { player } from "./gameState.js";

const playerBoard = document.getElementById("player-grid");
const status = document.getElementById("status");

export function renderPlayer(){
    status.innerHTML = '';
    status.textContent = 'Your Turn';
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
            else if(player.board.map[i][j] === 'h'){
                cell.classList.add('hit');
            }
            else if(player.board.map[i][j] === 'x'){
                cell.classList.add('miss');
            }
            playerBoard.appendChild(cell);
        }
    }

}