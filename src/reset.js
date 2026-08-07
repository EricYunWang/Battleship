import { gameDrive } from "./gameDrive.js";
import { player, computer } from "./gameState.js";

export function reset(){
    player.board.reset();
    computer.board.reset();

    gameDrive();

}