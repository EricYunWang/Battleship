import { ComputerPlayer, Player } from "./player.js";
import { Ship } from "./ship.js";
import { renderPlayer } from "./renderPlayer.js";
import { renderEnemy } from "./renderEnemy.js";
import { placeRandomShips } from "./placerRandomShips.js";
import { placePlayerShips } from "./placePlayerShips.js";
import { playerAttack } from "./attackByPlayer.js";
import { computerAttack } from "./attackByComputer.js";
import { player, computer } from "./gameState.js";



const playerBoard = document.getElementById("player-grid");

export function gameDrive(){
    

    placeRandomShips(computer);
    placeRandomShips(player);
    //placePlayerShips(player);

    renderPlayer();
    renderEnemy();
    console.log(player);
}
