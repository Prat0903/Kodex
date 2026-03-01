var main = document.querySelector('#main')
var dice = document.querySelector('#dice')
var button = document.querySelector('button')

var dice1 = document.createElement('img')
var dice2 = document.createElement('img')
var h2 = document.createElement('h2')

dice.append(dice1, dice2)
main.appendChild(h2)


button.addEventListener('click', function () {
    var player1 = Math.floor(Math.random() * 6) + 1
    var player2 = Math.floor(Math.random() * 6) + 1

    dice1.src = `./${player1}.png`
    dice2.src = `./${player2}.png`

    dice1.style.height = '100px'
    dice2.style.height = '100px'

    if (player1 > player2) {
        h2.innerText = 'Player 1 wins'
    } else if (player2 > player1) {
        h2.innerText = 'Player 2 wins'
    } else {
        h2.innerText = 'Tie'
    }
})

