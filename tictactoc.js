let btns=document.querySelectorAll(".btn");
let reset=document.querySelector(".reset");
let newgame=document.querySelector(".newgame");
let win=document.querySelector(".win");
let draw=document.querySelector(".draw");
let count=0;
let turnO=true;
let winpartterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];
btns.forEach((btn)=>{
    btn.addEventListener("click",() => {
        if(turnO){
            btn.innerText="O";
            turnO=false;
        } else {
            btn.innerText="X";
            turnO=true;
        }
        btn.disabled=true;
        count++;
        winning();
        drawgame();
        
    });
});
const winning =() => {
    let isWinner=false;
    for(let parttern of winpartterns){
        let pos1=btns[parttern[0]].innerText;
        let pos2=btns[parttern[1]].innerText;
        let pos3=btns[parttern[2]].innerText;
        if(pos1!=="" && pos2!=="" && pos3!==""){
            if(pos1===pos2&&pos2===pos3){
                win.innerText=`Congratulation Winner ${pos1}`;
                win.classList.remove("show");
                isWinner=true;
                disableAll();
            }
        }
    }
}
const disableAll=()=>{
    btns.forEach((btn)=>{
        btn.disabled=true;
    })
}
const resetgame=()=>{
    turno=true;
    btns.forEach((btn)=>{
        btn.innerText="";
        btn.disabled=false;
    });
    win.classList.add("show");
}
reset.addEventListener("click",resetgame);

const newgm=()=>{
    turnO=true;
    btns.forEach((btn)=>{
        btn.innerText="";
        btn.disabled=false;
    });
    draw.classList.add("show");
    win.classList.add("show");
}
newgame.addEventListener("click",newgm);
const drawgame=()=>{
    if(count===9 && !isWinner){
        draw.innerText="It's a draw, start new game!"
        draw.classList.remove("show");
    }
}