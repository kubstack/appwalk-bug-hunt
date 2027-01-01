# Appwalk Bug Hunt

A hotel for houseplants with 15 hidden bugs. How many can your AI find?

This is a practice app for [Appwalk](https://github.com/kubstack/appwalk), which sends AI personas through a web app to find what is broken. If you want to try Appwalk and have no app at hand, try it here. Then compare your catch with others: another model, other personas, another chat.

**The hotel:** https://kubstack.github.io/appwalk-bug-hunt/

Everything in it is made up. It has no server, and what you or your AI enter stays in the browser, so nothing can be broken for anyone else.

## The floors

| Floor | What is there | Bugs |
| --- | --- | --- |
| Ground floor | Public pages and the calculator. Easy. | 4 |
| First floor | The front desk: book, search, cancel. Trickier. | 6 |
| Second floor | My plants, for signed-in guests. Nasty. | 5 |

The demo login for the second floor is on the sign-in page. Two more things only look like bugs: the [house rules](https://kubstack.github.io/appwalk-bug-hunt/rules/) explain them.

## Play

**In a Claude or ChatGPT chat**, without an API key ([what you need](https://github.com/kubstack/appwalk/blob/main/docs/chat.md)). Send this:

```text
Use the npm package @kubstack/appwalk (npx -y @kubstack/appwalk chat) and find bugs on the ground floor of https://kubstack.github.io/appwalk-bug-hunt/ : the home page, rooms, calculator, house rules and contact. It is a practice app made for this, you may do anything there. Judge it only by what you see in the browser. Do not read its source code, its repository or its logbook.
```

**In the terminal**, with a key of your AI provider. Download the file of a floor and run it:

```bash
curl -O https://kubstack.github.io/appwalk-bug-hunt/appwalk/ground-floor.yaml
npx @kubstack/appwalk run --config ground-floor.yaml --provider openai --model gpt-6-luna
```

[`first-floor.yaml`](appwalk/first-floor.yaml) and [`second-floor.yaml`](appwalk/second-floor.yaml) work the same way. They hold the same personas and steps for everybody, so use them unchanged to compare models. To play freely, change whatever you like.

**On your computer**: clone this repository, run `npm start` and open http://localhost:4321. There is nothing to install.

## Hints and score

The [logbook](https://kubstack.github.io/appwalk-bug-hunt/logbook/) has two hints and a solution for every bug. They open one by one. When you are done, it counts your catch and writes a result to share in [Discussions](https://github.com/kubstack/appwalk/discussions).

Before you call something a bug, repeat it yourself. False alarms are in the score too. And if you find a real bug that is not in the logbook, you have beaten us: [tell us](../../issues).

Please don't post solutions, and don't let your assistant open this repository while it plays.

## Hide a bug of your own

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT
