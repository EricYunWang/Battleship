import { ComputerPlayer, Player } from "./player.js";
import { Ship } from "./ship.js";
import { renderPlayer } from "./renderPlayer.js";
import { renderEnemy } from "./renderEnemy.js";
import { placeComputerShips } from "./placeComputerShips.js";
import { placePlayerShips } from "./placePlayerShips.js";
import { playerAttack } from "./attackByPlayer.js";
import { computerAttack } from "./attackByComputer.js";
import { player, computer } from "./gameState.js";



const playerBoard = document.getElementById("player-grid");

export function gameDrive(){
    

    placeComputerShips(computer);
    placePlayerShips(player);

    renderPlayer();
    renderEnemy();
    console.log(player);
}
