import { computerAttack } from "./attackByComputer.js";
import { player, computer } from "./gameState.js";
import { renderEnemy } from "./renderEnemy.js";
import { reset } from "./reset.js";

export function playerAttack(event){
    const cell = event.target;
    const x = cell.dataset.x;
    const y = cell.dataset.y;
    
    if(player.attack(computer.board, [x,y]) === true){
        renderEnemy();
        if(computer.board.allShipSunk()=== true){
            alert("Game over, you won");
            reset();
            return;
        }
        // setTimeout(() => {
        //     console.log("enemy turn");
        //     computerAttack(computer, player.board);
        // }, 2000);
        computerAttack(computer, player.board);
    }


    
}