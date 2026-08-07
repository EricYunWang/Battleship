import { renderPlayer } from "./renderPlayer.js";

export function computerAttack(player, board){
    player.randomAttack(board);
    renderPlayer();
}