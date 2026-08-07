
export function placeRandomShips(inputPlayer){
    inputPlayer.board.reset();
    let coord, dir;
    for(let i = 0; i < 2; i++){
        coord = generateCoord();
        dir = generateDir();
        let placed = inputPlayer.board.placeShip(1, coord, dir);
        if (placed === false){
            i--;
        }
    }
    
    for(let i = 0; i < 2; i++){
        coord = generateCoord();
        dir = generateDir();
        let placed = inputPlayer.board.placeShip(2, coord, dir);
        if (placed === false){
            i--;
        }
    }

    for(let i = 0; i < 1; i++){
        coord = generateCoord();
        dir = generateDir();
        let placed = inputPlayer.board.placeShip(3, coord, dir);
        if (placed === false){
            i--;
        }
    }

    for(let i = 0; i < 1; i++){
        coord = generateCoord();
        dir = generateDir();
        let placed = inputPlayer.board.placeShip(4, coord, dir);
        if (placed === false){
            i--;
        }
    }

    for(let i = 0; i < 1; i++){
        coord = generateCoord();
        dir = generateDir();
        let placed = inputPlayer.board.placeShip(5, coord, dir);
        if (placed === false){
            i--;
        }
    }


}

function generateCoord(){
    let x = Math.floor(Math.random() * 10);
    let y = Math.floor(Math.random() * 10);
    let coord = [x, y];
    return coord;
}

function generateDir(){
    let x = Math.floor(Math.random() * 2);
    if(x == 1){
        return 'h';
    }
    else return 'v';
}