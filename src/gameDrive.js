import { ComputerPlayer, Player } from "./player.js";
import { Ship } from "./ship.js";
import { renderPlayer } from "./renderPlayer.js";
import { renderEnemy } from "./renderEnemy.js";


const playerBoard = document.getElementById("player-grid");

export function gameDrive(){
    const player = new Player();
    const computer = new ComputerPlayer();
    renderPlayer(player);
    renderEnemy(computer);


    

    console.log(player);
}
