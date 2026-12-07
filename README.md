# Rock Paper Scissors

A small browser game built with HTML, CSS and plain JavaScript. Pick a move, play against the computer, and try to be the first to win 5 rounds.

## Features

- Clickable image buttons for rock, paper and scissors
- Random computer moves
- Live scoreboard for the player and the computer
- A message after each round showing the result
- A pop-up when either side reaches 5 wins
- A **Reset Score** button
- Dark theme

## How to play

1. Click the rock, paper or scissors image.
2. The computer picks its move at random.
3. Read the result below the scoreboard.
4. The first side to win 5 rounds wins the match.

| Move | Beats |
|------|-------|
| Rock | Scissors |
| Paper | Rock |
| Scissors | Paper |

If both sides pick the same move, the round is a draw and no one scores.

## How to run

No installation or build step is needed.

```bash
git clone https://github.com/mohammedmando2006mn-cell/rock-paper-scissors.git
cd rock-paper-scissors
```

Then open `index.html` in your browser.

## Project structure

```
rock-paper-scissors/
├── images/
│   ├── fist.png
│   ├── hand-paper.png
│   └── scissors.png
├── index.html       # Page structure
├── style.css        # Layout and colors
├── java-script.js   # Game logic
└── README.md
```

## Known issues

- Resetting the score (with the button or after a match ends) clears the numbers on screen, but not the totals stored in the code. The old score comes back on the next point, and later matches don't end correctly. Refresh the page to start a clean game.

## What I practiced

- Selecting and updating elements with the DOM
- Handling click events
- Using `data-*` attributes
- Functions and conditionals
- Random numbers with `Math.random()`
- Layout with Flexbox

## Author

MaJo