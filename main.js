function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function getHumanChoice() {
    let choice = prompt("enter your choice");
    return choice;
}

let humanScore = 0;
let computerScore = 0;

// the problem is to play rock paper sciccors betweeen player and computer , player inputs , computer randomly gives a choice
// the round is played between them the human choice compared to computer choice
// rock wins scissors , scissors wins paper, paper wins rock

function playRound(humanSelection, computerSelection ) {

  if (humanSelection.toLowerCase() === computerSelection.toLowerCase())
  {
    console.log('Tie!');
    return;
  }

  else if (humanSelection.toLowerCase() === 'rock' && computerSelection.toLowerCase() === 'scissors'){
    humanScore++;
    console.log(' you won! rock beats scissors');
  }
  else if (humanSelection.toLowerCase() === 'rock' && computerSelection.toLowerCase() === 'paper')
  {
    computerScore++;
    console.log(' you lose! paper beats rock');
  }
  else if (humanSelection.toLowerCase() === 'paper' && computerSelection.toLowerCase() === 'scissors')
  {
    computerScore++;
    console.log(' you lose! paper beats scissors');
  }
  else if (humanSelection.toLowerCase() === 'scissors' && computerSelection.toLowerCase() === 'rock')
  {
    computerScore++;
    console.log(' you lose! scissors beats rock');
  }
  else if (humanSelection.toLowerCase() === 'paper' && computerSelection.toLowerCase() === 'rock')
  {
    humanScore++;
    console.log(' you won! paper beats rock');
  }
  else if (humanSelection.toLowerCase() === 'scissors' && computerSelection.toLowerCase() === 'paper')
  {
    humanScore++;
    console.log(' you won! scissors beats paper');
  }
}

function playRound()
{
  for (let i = 0; i < 5; i++)
  {
    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
  }
  if (humanScore > computerScore )
    {
      console.log('you won');
      return;
    }
  if(computerScore > humanScore)
    {
      console.log('you lost');
      return;
    }
  else {
    console.log('tie')
  }
}
playRound();

