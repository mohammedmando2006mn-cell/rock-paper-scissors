# rock-paper-scissors# Rock Paper Scissors

A small browser game written in plain JavaScript. You play against the computer using pop-up boxes.

## How to run

1. Save the game code as `script.js`.
2. In the same folder, create `index.html`:

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8">
    <title>Rock Paper Scissors</title>
  </head>
  <body>
    <script src="script.js"></script>
  </body>
</html>
```

3. Open `index.html` in your browser.

## Controls

| Input | Action |
|-------|--------|
| 1 | Rock |
| 2 | Paper |
| 3 | Scissors |
| 4 | Reset the score |
| 5 | End the game |
| Cancel | End the game |

Any other input shows "no such option" and asks again.

## Rules

- Rock beats scissors
- Paper beats rock
- Scissors beat paper
- The same choice is a draw

The score is shown after each round. Draws don't change it. Refreshing the page starts a new game with the score at zero.

## What I practiced

- Functions
- Conditionals
- `while` loops
- Converting `prompt()` input to numbers
- Random numbers with `Math.random()`