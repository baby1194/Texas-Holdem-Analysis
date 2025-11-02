// import fs from "fs";
const fs = require("fs");
const {
  analyzeRunnerRunnerOuts,
  createCard,
  analyzeOuts,
} = require("./texas-holdem-runner-runner.js");

// Define the board state (3 cards)
const boardState = [
  createCard("3", "diamond"),
  createCard("6", "heard"),
  createCard("10", "diamond"),
];

// Define players with their hole cards
const players = [
  {
    id: "player1",
    cards: [createCard("J", "heart"), createCard("2", "diamond")],
  },
  {
    id: "player2",
    cards: [createCard("10", "spade"), createCard("3", "heart")],
  },
  {
    id: "player3",
    cards: [createCard("10", "heart"), createCard("7", "spade")],
  },
];

const results = analyzeOuts(boardState, players);

fs.writeFileSync("results.json", JSON.stringify(results, null, 2));
console.log(`Total combinations: ${results.totalCombinations}`);
console.log(`Ties: ${results.tieCount}`);
