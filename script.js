let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset");
let newgamebtn = document.querySelector("#new-btn");
let msgcontainer = document.querySelector(".winmsg");
let msg = document.querySelector("#msg");

let turn = true; //true = X, false = O
let moveCount = 0;

const winpattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turn) {
            box.innerText = "X";
            turn = false;
        } else {
            box.innerText = "O";
            turn = true;
        }

        box.disabled = true;
        moveCount++;

        const winnerFound = check();
        if (!winnerFound && moveCount === 9) {
            showDraw();
        }
    });
});

const resetgame = () => {
    turn = true;
    moveCount = 0;
    enable();
    msgcontainer.classList.add("hide");
};

const disable = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

const enable = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

const show = (winner) => {
    msg.innerText = `Badhai ho, Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disable();
};

const showDraw = () => {
    msg.innerText = "It's a draw!";
    msgcontainer.classList.remove("hide");
    disable();
};

const check = () => {
    for (let pattern of winpattern) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 != "" && pos2 != "" && pos3 != "") {
            if (pos1 === pos2 && pos2 === pos3) {
                show(pos1);
                return true;
            }
        }
    }
    return false;
};

newgamebtn.addEventListener("click", resetgame);
resetbtn.addEventListener("click", resetgame);
