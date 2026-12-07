let boxes=document.querySelectorAll(".box");
let reset=document.querySelector("#reset");
 let newgame=document.querySelector("#new");
 let winmsg=document.querySelector(".winmsg");
 let msg=document.querySelector("#msg");

let turn=true;
let moveCount = 0;

let winpattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

    boxes.forEach((box) => {
          box.addEventListener("click",()=>{
            console.log("box was clicked");
            if(turn)
            {
            box.innerText="X";
            turn=false;
            }
            else
            {
                box.innerText ="O";
                turn=true;
            }
            box.disabled=true;
            moveCount++;

            const winnerFound = check();
            if (!winnerFound && moveCount === 9) {
                showDraw();
            }
          });
    });

    const disable = () => {
        for(let box of boxes) {
            box.disabled=true;
        }
    }

    const enable = () => {
        for(let box of boxes) {
            box.disabled=false;
            box.innerText="";
        }
    }

    const show = (winner) => {
        disable();
        msg.innerText  = `Badhai ho, Winner is ${winner}`;
        winmsg.classList.remove("hide");
    }

    const showDraw = () => {
        disable();
        msg.innerText = "It's a draw!";
        winmsg.classList.remove("hide");
    }

    const check = () => {
        for(let pattern of winpattern) {
                let pos1=boxes[pattern[0]].innerText;
                let pos2=boxes[pattern[1]].innerText;
                let pos3=boxes[pattern[2]].innerText;

                if(pos1!="" && pos2!="" && pos3!="") 
                {
                    if(pos1==pos2 && pos2==pos3)
                    {
                        console.log("Winner : ",pos1);
                        show(pos1);
                        return true;
                    }
                }

        }
        return false;
    };

    const resetGame = () => {
            turn=true;
            moveCount = 0;
            enable();
            winmsg.classList.add("hide");
    };

    newgame.addEventListener("click",resetGame);
    reset.addEventListener("click",resetGame);
