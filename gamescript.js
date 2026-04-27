let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let WinMsg = document.querySelector("#winner-msg");
let drawMsg = document.querySelector("#draw-msg");

let turn0 = true ;
let winningpatterns = [
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
];

let count = 0 ;
for(let box of boxes){
    box.addEventListener("click",()=>{
        count++;
        console.log(count);
        if (turn0=== true){
            box.innerText = "O";
            turn0 = false ;
        }
        else{
            box.innerText = "X";
            turn0 = true ;
        }
        box.disabled = true ;
        checkWinner();
    });
}
 const checkWinner = () =>{
    let winner = null;
    for (let pattern of winningpatterns){
      let pos1 = boxes[pattern[0]].innerText;
      let pos2 = boxes[pattern[1]].innerText;
      let pos3 = boxes[pattern[2]].innerText;
      if (pos1 !== "" && pos2 !== "" && pos3 !== ""){
        if (pos1 == pos2 && pos2 == pos3){
             winner = pos1;
             break;
        }
      }
    }
    if (winner){
      showWinner(winner);
    } else if (count === 9){
      showDraw();
    }
};
 const showWinner = (winner) =>{
    WinMsg.innerText = "Congratulations , Winner is " + winner;
    msgContainer.classList.remove("hide");
    WinMsg.classList.remove("hide");
    newBtn.classList.remove("hide");
    for(let box of boxes){
        box.disabled = true ;
    }
};
const showDraw = () =>{
    drawMsg.classList.remove("hide");
    msgContainer.classList.remove("hide");
    newBtn.classList.remove("hide");
};

const resetGame = () => {
    turn0 = true;
    count = 0;
    for (let box of boxes){
        box.innerText = "";
        box.disabled = false;
    }
    WinMsg.classList.add("hide");
    drawMsg.classList.add("hide");
    newBtn.classList.add("hide");
    msgContainer.classList.add("hide");
};

newBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);
