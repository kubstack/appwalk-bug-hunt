# Hide a bug of your own

The best bugs are the ones you have met in real life. Hide one here and watch others look for it.

## A good hidden bug

- People would be annoyed by it in a real application.
- It shows in the browser, every time, to one of the [personas](https://github.com/kubstack/appwalk/blob/main/docs/personas.md) of Appwalk.
- The page or the house rules say what is right, so nobody can argue that it is a feature.
- It does not get in the way of the other bugs.
- It harms nobody: nothing leaves the browser, and nothing is a danger to the computer of a player.

## How to hide it

1. Change the hotel. Write the code as if it were right: no comment, name or switch that gives the bug away.
2. Write its card into a file `my-bug.json`:

   ```json
   {
     "floor": "First floor",
     "hints": ["A riddle that points to the place.", "Which persona to send, and where."],
     "solution": "Where it is, what happens and what should happen."
   }
   ```

3. Run `npm run card -- my-bug.json`. It encodes the card and puts it into the logbook. Delete `my-bug.json`.
4. Put the new numbers of bugs into the README and run `npm test`.
5. Try it: send the persona there with Appwalk and see whether it finds the bug.
6. Open a pull request named after the floor, such as "First floor: one more". Don't say there what the bug is.

Whoever opens the change itself will see the bug. That is fine, it is a game.

## Other changes

A real bug, one that is not in the logbook, is welcome as an issue. Please don't fix the hidden ones.
