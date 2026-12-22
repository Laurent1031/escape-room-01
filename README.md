# The Clockmaker's Study
[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=escape-room-01)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/Laurent1031/escape-room-01/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=escape-room-01)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/Laurent1031/escape-room-01/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=escape-room-01)

A one-room escape game in a single static HTML file — no build step, no
external requests, no assets. The whole study (door, wall clock, painting,
bookshelf, desk, safe, plant) is hand-drawn SVG; sound effects are
synthesised with WebAudio.

You wake locked in the clockmaker's study. Three locks stand between you
and the door, and every clue is hidden in plain sight:

1. **Desk drawer keypad** — a four-digit code. Something in the room is
   already telling the time…
2. **Safe dial** — a three-number combination. Gold Roman numerals on the
   bookshelf (and a secret behind the painting) know the order.
3. **Door key lock** — a big iron key, kept somewhere very safe indeed.

## How to play

- **Click** objects in the room to examine them (clock, books, painting,
  desk drawer, safe, plant, door).
- Items you find go into the **inventory** panel. Click an item to select
  it, then click where you want to use it.
- The drawer opens with a **keypad** (mouse or number keys, `Enter` to
  confirm); the safe opens with a **rotating dial** (click / `←` `→` /
  mouse wheel to turn, `SET` or `Enter` to lock in each number).
- **💡 Hint** gives progressive, state-aware hints; **↺ Reset** restarts
  the room. Keys: `H` hint, `R` reset, `Esc` closes a panel.
- Escape to see your **time, hints used, and star rating**.

Best played in desktop Chrome with mouse and keyboard. Just open
`game/index.html`.

## License

MIT — see [LICENSE](LICENSE).
