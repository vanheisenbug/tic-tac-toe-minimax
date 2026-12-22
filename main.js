/**
 * Tic Tac Toe using Minimax Algorithm
 */

/**
 * 1st 3 inner arrays represent one winning line (coordinate) in the game board
 * 2nd inner array represents each winning lines (coordinates) in the winning combo
 * 3rd outer array represents the entire map of winning lines (combos)
 */
const MAP_OF_WINNING_LINES = [
  // Horizontal
  [
    [0, 0],
    [0, 1],
    [0, 2],
  ],
  [
    [1, 0],
    [1, 1],
    [1, 2],
  ],
  [
    [2, 0],
    [2, 1],
    [2, 2],
  ],
  // Vertiical
  [
    [0, 0],
    [1, 0],
    [2, 0],
  ],
  [
    [0, 1],
    [1, 1],
    [2, 1],
  ],
  [
    [0, 2],
    [1, 2],
    [2, 2],
  ],
  // Diagonal
  [
    [0, 0],
    [1, 1],
    [2, 2],
  ],
  [
    [0, 2],
    [1, 1],
    [2, 0],
  ],
];

let board = [
  ["", "", ""],
  ["", "", ""],
  ["", "", ""],
];

function playerMove(positionInBoard) {}

function computerMove(positionInBoard) {}

function checkBoardIfThereIsAWinner(gameBoard) {}

function miniMax(depth, isMaximizing) {}
