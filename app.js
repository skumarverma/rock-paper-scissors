let userScore=0;
let compScore=0;
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userscorePara=document.querySelector("#user-score");
const compscorePara=document.querySelector("#comp-score");

const draGame=()=>{
    msg.innerText=`Game Was Draw. Play Again!`;
    msg.style.backgroundColor="#081b31";
};

const showWinner=(userwin,userChoice,compChoice)=>{
    if(userwin){
        userScore++;
        userscorePara.innerText=userScore;
        msg.innerText=`You Win! your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
    }
        else{
            compScore++;
            compscorePara.innerText=compScore;
            msg.innerText=`You Lose! ${compChoice} beats your ${userChoice}`;
            msg.style.backgroundColor="red";
        }
    }


const genCompChoice=()=>{
    const option=["rock","paper","scissor"];
    const randIdx=Math.floor(Math.random()*3);
    return option[randIdx];
}

const playGame=(userChoice)=>{
//generate computer choice
const compChoice=genCompChoice();

if(userChoice===compChoice)
{
    draGame();
}else{
    let userwin=true;
    if(userChoice==="rock")
    {
        //paper,scissor
        userwin = compChoice==="paper"?false:true;

    }else if(userChoice==="paper")
        {
        //sciossor,rock
        userwin=compChoice==="scissor"?false:true;
    }else{
        //rock
        userwin=compChoice==="rock"?false:true;
    }
    showWinner(userwin,userChoice,compChoice);
}
};

choices.forEach((choice) => {
   const userChoice=choice.getAttribute("id");
    choice.addEventListener("click",()=>{
playGame(userChoice);//in function pass userChoice
    });
});