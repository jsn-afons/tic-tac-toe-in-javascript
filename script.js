// const Gameboard = {
//     // The Board is basically an Array of Arrays
//     board : [null,null,null,
//             null,null,null,
//             null,null,null],
//     getBoard : function(){
//                 return this.board
//                  },
//     placeMark: function(position, mark){
//                 if (this.board[position] == null)
//                 {this.board.splice(position, 1, mark)}
//                 else{
//                     return "That position has already been used."
//                 }
//                 },
//     reset: function(){
//             this.board = [null,null,null,
//                         null,null,null,
//                         null,null,null]
//             this.markers = ["X","O"]
//             },
//     markers : ["X","O"],
// }
let winner = null
class GameBoard{
    constructor(){ //Javascript Version of def __init__():
        this.board = [null,null,null,
                    null,null,null,
                    null,null,null]
        this.markers = ["x","o"]
    }

    getBoard(){
        return this.board
    }

    placeMark(position, mark){
        if (this.board[position] == null)
            {this.board.splice(position, 1, mark)}
            else{
                return "That position has already been used."
            }
    }

    reset(){
        this.board = [null,null,null,
                    null,null,null,
                    null,null,null]
        this.markers = ['x','o']
    }
}

const gameboard = new GameBoard()

const Player = (() =>{
    // Create a list of players current playing
    let players = [];

    const createPlayer = (playerName) =>{
        // Now we Create the player object using a factory function then we can assign it to a player
            let playerMarker = undefined
            if (gameboard.markers){
                playerMarker = gameboard.markers.shift()
            } else{
                return "Player Limit reached."
            }
            const playerObject = {playerName, playerMarker}
            return playerObject
            };
    
    const setUpPlayers = (name1, name2) => {
        // This function is to fill the players array with the two players
        players.push(createPlayer('Player X'))
        players.push(createPlayer('Player O'))
    };

    let currentPlayer;
    let lastPlayer;
    const PlayRound = (playerX, playerO, position) => {
        // onClick this function should alternate between the two players, playing a round on the position variable passed through it
        let player1 = playerX
        let player2 = playerO

        if (gameboard.getBoard().includes(null)){
            if (lastPlayer === undefined || lastPlayer === player2){
                // if theres a last player check who it was and change it 
                currentPlayer = player1
                // console.log(`Current player : ${currentPlayer.playerName}`)
                lastPlayer = player1
                let currentMark = currentPlayer.playerMarker
                gameboard.placeMark(position, currentPlayer.playerMarker)
                Game.checkWin()
                return currentMark
            } else{
                currentPlayer = player2
                console.log(`Current player : ${currentPlayer}`)
                lastPlayer = player2
                let currentMark = currentPlayer.playerMarker
                gameboard.placeMark(position, currentPlayer.playerMarker)
                Game.checkWin()
                return currentMark
            }
    
        } else{
            console.log(`Game is over`)
        }
        }
    
    const findPlayer = function(marker){
        for (let i=0; i < players.length; i++){
            if (players[i].playerMarker === marker){
                return players[i]
            }
        }
    }
    
    const getPlayers = () => {
       return players
    }

    return {createPlayer, PlayRound, setUpPlayers, getPlayers, PlayRound, findPlayer, players}
})();


const Game = (() => {
    let GameOver = false
    
    const StartGame = function(){
        gameboard.reset()
        Player.setUpPlayers('Player1', 'Player2')
    };
    const PlayTurn = function(position){
        const currentMark = Player.PlayRound(Player.players[0], Player.players[1] ,position)
        checkWin()
        return currentMark
    }
    const checkWin = function(){
        // Top Row Horizontal
        const winningCombos = [
            [0, 1, 2], // top row
            [3, 4, 5], // middle row
            [6, 7, 8], // bottom row
            [0, 3, 6], // top column
            [1, 4, 7], // middle column
            [2, 5, 8], // last column
            [6, 4, 2], // diagonal /
            [0, 4, 8], // diagonal \
        ]
    for (const combo of winningCombos){ // Takes one part of the winnig combos eg. [0, 1, 2]
        if (gameboard.getBoard()[combo[0]] === gameboard.getBoard()[combo[1]] && gameboard.getBoard()[combo[1]] === gameboard.getBoard()[combo[2]] && gameboard.getBoard()[combo[0]] !== null){
            winner = Player.findPlayer(gameboard.getBoard()[combo[0]])
            return true
        } 
    }  
    if (!gameboard.getBoard().includes(null)){
        return 'draw'
    }      
    }
    return {StartGame, PlayTurn, GameOver, checkWin}
})()

// ------------------------Game Play Loop -----------------------------------//
// Player.setUpPlayers()
// let playerX = Player.players[0];
// let playerO = Player.players[1];
// let currentPlayer = playerO
Game.StartGame()



const cells = document.querySelectorAll('.cells')
const result = document.getElementById('result')

cells.forEach((cell, index)=> {
    cell.addEventListener('click', (e) =>{ //e reprents the event
        let currentPlay = Game.PlayTurn(index)
        let gameStatus = Game.checkWin()
        cell.classList.add(currentPlay)
        if (gameStatus === true){
            result.textContent = `${currentPlay} wins.`
            result.style.display = "block"
            cell.disabled = true
        } else if (gameStatus === 'draw'){
            result.textContent = `DRAW`
            result.style.display = "block"
            cell.disabled = true
        }
        console.log(gameboard.getBoard())
    })
})

const resetButton = document.getElementById('reset-btn')

resetButton.addEventListener('click', ()=>{
    Game.StartGame()
})