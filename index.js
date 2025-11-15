let first_card = 11 //(Math.random()*12)+2;
let Second_card = 1  //(Math.random()*12)+2;
let card=[first_card,Second_card];
let Sum = first_card + Second_card;
let isAlive=true;
let message = document.getElementById("message");
let Start = document.getElementById("Start");
let AddTxt= document.getElementById("Sum");
let CardTxt= document.getElementById("cards");
let newCard = document.getElementById("NewCard");

function Game(){renderGame();}

function renderGame() {
if (Sum <= 20) {
    message.innerText="You want to draw card";
    AddTxt.innerText = AddTxt.innerText + " " + Sum;
    CardTxt.innerText = `${CardTxt.innerText}  ${card[0]}  ${card[1]} `;
}
else if (Sum === 21) {
    message.innerText="You won";
    AddTxt.innerText = AddTxt.innerText + " " + Sum;
    CardTxt.innerText = `${CardTxt.innerText}  ${card[0]}  ${card[1]}`;

}
else {
      message.innerText="You are out";
    AddTxt.innerText = AddTxt.innerText + " " + Sum;
    CardTxt.innerText = `${CardTxt.innerText}  ${card[0]}  ${card[1]} `;
      isAlive=false;

}
}
Start.addEventListener("click",Game);
function New() {
    let third_card = 9;
    Sum = Sum + third_card;
    renderGame();
}
newCard.addEventListener("click",New)
