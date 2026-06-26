let userScore=0;
let compScore=0;
const msg=document.querySelector("#message-display");
const choices=document.querySelectorAll(".choice");
const us=document.querySelector("#user-score");
const cs=document.querySelector("#comp-score");


const genComputerChoice=()=>
{
    const options=["rock","paper","scissors"];
    const idx=Math.floor(Math.random()*3);
    return options[idx];

};
const drawGame=()=>
{
    console.log("it is a draw");
     msg.innerText = "Game was a Draw!!";
    msg.style.backgroundColor = "gray";
};
const showWinner=(userWin)=>
{if(userWin)
{
    console.log("User win");
    msg.innerText="You Win!!!";
    msg.style.backgroundColor="green";
    userScore++;
    us.innerText=userScore;


}
else
{
    
    console.log("User lose");
    msg.innerText="You Lose!!!";
      msg.style.backgroundColor="red";
      compScore++;
    cs.innerText=compScore;



}

};
const playGame=(userChoice)=>
{
    console.log("user choice=",userChoice);
    const compChoice=genComputerChoice();
    console.log(compChoice);
    if(userChoice===compChoice)
    {
        drawGame();
    }
    else
    {
        let userWin=true;
        if(userChoice==="rock")
        {
            userWin=compChoice==="paper"?false:true;

        }
        else if(userChoice==="paper")
        {
            userWin=compChoice==="scissors"?false:true;
        }
        else{
            userWin=compChoice==="rock"?false:true;

        }
        showWinner(userWin);
    }
    



};


choices.forEach((choice)=>{
    console.log(choice);
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");

        console.log("choice was clicked",userChoice);
         playGame(userChoice);

    });

    });


