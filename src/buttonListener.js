import { reset } from "./reset.js";

export function attachButtons(){
    const randombutton = document.getElementById("random");

    randombutton.addEventListener('click', function() {
        console.log("e");
        reset();
    });
}
