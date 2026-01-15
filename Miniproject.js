
let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".images");
const msg =document.querySelector("#msg");

const drawGame=()=>{
    console.log("game was draw");
    msg.innerText="game was draw";
};



const showWinner=(userwin)=>{
    if(userwin){
        console.log("you win!");
        msg.innerText="Congratulation! you win";
        msg.style.backgroundColor="green"
    } else{
        console.log("u lose");
        msg.innerText="try again ,you lose";
        msg.style.backgroundColor="red";
    }
};

const gameChoice =()=>{
    const option=[ "rock","paper","scissors"];
   const randIdx =Math.floor(Math.random()*3);
   return option[randIdx];
}

const playGame = (userChoice)=>{
    console.log("user choice = ",userChoice);

    const compChoice=gameChoice();
     console.log("computer choice = ",compChoice);



     if(userChoice === compChoice){
      
        drawGame();

     }
     else{
        let userwin=true;
        if(userChoice==="rock"){
            userwin=compChoice==="paper"?false:true;
        }else if(userChoice==="paper"){
            userwin=compChoice==="scissors"?false:true;
        }else {
            userwin=compChoice==="rock"?false:true;
        }

        showWinner(userwin);
     }
};

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
           const userChoice=choice.getAttribute("id");
        
        playGame(userChoice);
    });
});

