import { renderPlayer } from "./renderPlayer.js";
import { renderEnemy } from "./renderEnemy.js";
import { placeRandomShips } from "./placerRandomShips.js";
import { player, computer } from "./gameState.js";



const playerBoard = document.getElementById("player-grid");

export function gameDrive(){
    

    placeRandomShips(computer);
    placeRandomShips(player);
    //placePlayerShips(player);

    renderPlayer();
    renderEnemy();


}
