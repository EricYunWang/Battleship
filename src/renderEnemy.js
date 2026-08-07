import { playerAttack } from "./attackByPlayer.js";
import { Ship } from "./ship.js";
import { player, computer } from "./gameState.js";

const enemyBoard = document.getElementById("enemy-grid");

export function renderEnemy(){
    enemyBoard.innerHTML = '';
    for(let i = 0; i < 10; i++){
        for(let j = 0; j < 10; j++){
            const cell = document.createElement('div');
            cell.classList.add("cell");
            cell.dataset.x = i;
            cell.dataset.y = j;
            if(computer.board.map[i][j] instanceof Ship){
                cell.classList.add('ship');
            }
            else if(computer.board.map[i][j] === 'h'){
                cell.classList.add('hit');
            }
            else if(computer.board.map[i][j] === 'x'){
                cell.classList.add('miss');
            }
            cell.addEventListener('click', playerAttack);
            enemyBoard.appendChild(cell);
        }
    }
}