import { Ship } from "./ship.js";

const enemyBoard = document.getElementById("enemy-grid");

export function renderEnemy(enemy){
    enemy.board.placeShip(2,[4,0], "v");
    enemy.board.placeShip(5, [0,3], "v");
    enemyBoard.innerHTML = '';
    for(let i = 0; i < 10; i++){
        for(let j = 0; j < 10; j++){
            const cell = document.createElement('div');
            cell.classList.add("cell");
            cell.dataset.x = i;
            cell.dataset.y = j;
            if(enemy.board.map[i][j] instanceof Ship){
                cell.classList.add('ship');
            }
            enemyBoard.appendChild(cell);
        }
    }
}