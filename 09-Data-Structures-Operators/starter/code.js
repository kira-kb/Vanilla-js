'use strict';
const game = {
  team1: 'Bayern Munich',
  team2: 'Borrussia Dortmund',
  players: [
    [
      'Neuer',
      'Pavard',
      'Martinez',
      'Alaba',
      'Davies',
      'Kimmich',
      'Goretzka',
      'Coman',
      'Muller',
      'Gnarby',
      'Lewandowski',
    ],
    [
      'Burki',
      'Schulz',
      'Hummels',
      'Akanji',
      'Hakimi',
      'Weigl',
      'Witsel',
      'Hazard',
      'Brandt',
      'Sancho',
      'Gotze',
    ],
  ],
  score: '4:0',
  scored: ['Lewandowski', 'Gnarby', 'Lewandowski', 'Hummels'],
  date: 'Nov 9th, 2037',
  odds: {
    team1: 1.33,
    x: 3.25,
    team2: 6.5,
  },
  avg() {
    return (this.odds.team1 + this.odds.team2 + this.odds.x) / 3;
  },
};

// const [players1, players2] = game.players;

// const [gk, ...fieldPlayers] = players1;
// const allPlayers = [...players1, ...players2];
// console.log(allPlayers);
// const players1Final = [...players1, 'thiago', 'perisic', 'coutinho'];
// console.log(players1Final);

// const {team1} = game;
// const {x: draw} = game;
// const {team2} = game;
// const {
//   odds: { team1, x: draw, team2 },
// } = game;

// const printGoals = function (...input) {
//   console.log(`${input} , ${input.length}`);
// };

// printGoals('Davies', 'Kimmich', 'Muller', 'Lewandowski');

// (team1 < team2 && console.log('team1 will winn!!!')) ||
//   (team1 > team2 && console.log('team2 will winn!!!')) ||
//   (team1 == team2 && console.log('they got draw !!!'));
// console.log('----challange 2 ----');

// const { scored } = game;
// const odds = Object.entries(game.odds);
// const scorers = {};

// for (const [i, goal] of scored.entries()) {
//   console.log(`"Goal ${i + 1}: ${goal}"`);
//   scorers[goal] = i;
// }
// console.log(scorers);
// console.log(game.avg());

// let active = '';
// for (const [team, odd] of odds) {
//   // console.log(`odd of victory ${game[team] || 'draw'}: ${index}`);
//   // or
//   const teamStr = team === 'x' ? 'draw' : `victory ${game[team]}`;
//   console.log(`odd of ${teamStr}: ${odd}`);
// }

// console.log('----challange 3 ----');

const gameEvents = new Map([
  [17, '⚽️ GOAL'],
  [36, '🔁 Substitution'],
  [47, '⚽️ GOAL'],
  [61, '🔁 Substitution'],
  [64, '🔶 Yellow card'],
  [69, '🔴 Red card'],
  [70, '🔁 Substitution'],
  [72, '🔁 Substitution'],
  [76, '⚽️ GOAL'],
  [80, '⚽️ GOAL'],
  [92, '🔶 Yellow card'],
]);

// const events = [...new Set(gameEvents.values())];
// gameEvents.delete(64);
// console.log(events);

// const gameTime = [...gameEvents.keys()].pop() / gameEvents.size;
// console.log(gameTime);
// console.log(`An event happened, on average, every ${gameTime} minutes`);

// for (const [key, val] of gameEvents)
//   console.log(`[${key <= 45 ? 'FIRST' : 'SECOND'} HALF] ${key}: ${val}`);

document.body.append(document.createElement('textarea'));
document.body.append(document.createElement('button'));
let i = 1;

document.querySelector('button').addEventListener('click', function () {
  const text = document.querySelector('textarea').value;
  const rows = text.toLowerCase().split('\n');
  console.log(rows);
  const map = new Map([
    [1, '✅'],
    [2, '✅✅'],
    [3, '✅✅✅'],
    [4, '✅✅✅✅'],
    [5, '✅✅✅✅✅'],
  ]);
  for (const row of rows) {
    const [first, second] = row.trim().split('_');
    // console.log(`${first}${second[0].toUpperCase() + second.slice(1)}`); or
    const output = `${first}${second.replace(
      second[0],
      second[0].toUpperCase()
    )}`;
    console.log(output.padEnd(20, ' ') + map.get(i));
    i++;
  }
});
