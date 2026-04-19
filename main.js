// code
const menuBar = document.getElementById("icon");
const xBtn = document.getElementById("iconx");
const sideBarDiv = document.getElementById("off-canvas")

let state = true;

function State(){
    if(state){
        sideBarDiv.style.transform = "translateX(0)";
        state = false;
    }
    else{
        sideBarDiv.style.transform = "translateX(-100%)";
        state = true;
    }
}

menuBar.addEventListener("click" , State);
xBtn.addEventListener("click" , State);
