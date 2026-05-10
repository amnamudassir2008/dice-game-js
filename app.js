
function rollDice() {
    let random1 = Math.floor(Math.random() * 6) + 1;
    let random2 = Math.floor(Math.random() * 6) + 1;
  
    document.getElementById("dice1").innerText = random1;
    document.getElementById("dice2").innerText = random2;
  
    let result = document.getElementById("result");
  
    if (random1 > random2) {
      result.innerText = " Player 1 Wins!";
    }
    else if (random2 > random1) {
      result.innerText = " Player 2 Wins!";
    }
    else {
      result.innerText = " It's a Draw!";
    }
  }
