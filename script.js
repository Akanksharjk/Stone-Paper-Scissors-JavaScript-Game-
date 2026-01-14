let choice = ["stone", "paper", "scissor"]

while (true) {
    let computerChoice = Math.floor(Math.random() * 3)
    let userChoice = Number(prompt("Enter your choice:\n0 = stone\n1 = paper\n2 = scissor"))

    if (userChoice < 0 || userChoice > 2 || isNaN(userChoice)) {
        alert("Invalid Choice! Please enter:\n0 for stone\n1 for paper\n2 for scissor")
        continue;
    }

    alert("Computer Chose : " + choice[computerChoice])
    alert("You Chose : " + choice[userChoice])

    if (computerChoice === userChoice) {
        alert("It's a Tie!")
    }
    else if (
        (computerChoice === 0 && userChoice === 2) ||
        (computerChoice === 1 && userChoice === 0) ||
        (computerChoice === 2 && userChoice === 1)
    ) {
        alert("Computer Wins! 🥳")
    }
    else {
        alert("You Win! 😍")
    }

    if (!confirm("Do you want to play again?")) {
        break;
    }
}
