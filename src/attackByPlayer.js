import { computerAttack } from "./attackByComputer.js";
import { player, computer } from "./gameState.js";
import { renderEnemy } from "./renderEnemy.js";
import { reset } from "./reset.js";

let isPlayerTurn = true;
const status = document.getElementById("status");


export function playerAttack(event){
    if(!isPlayerTurn){
        return;
    }
    const cell = event.target;
    const x = cell.dataset.x;
    const y = cell.dataset.y;
    
    if(player.attack(computer.board, [x,y]) === true){
        status.innerHTML = '';
        status.textContent = 'Enemy Turn';
        renderEnemy();
        isPlayerTurn = false;
        if(computer.board.allShipSunk()=== true){
            alert("Game over, you won");
            reset();
            return;
        }
        setTimeout(() => {
            computerTurn();
        }, 1000);
        
    }
    function computerTurn(){
        let move = computerAttack(computer, player.board);
        isPlayerTurn = true;
    }


    
}