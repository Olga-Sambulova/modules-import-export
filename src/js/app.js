const Game = require('./game.js').default;
const { GameSavingData, readGameSaving, writeGameSaving } = require('./game.js');

const game = new Game();
game.start();