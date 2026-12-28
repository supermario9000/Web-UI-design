# Games

The site root is a simple game-selection menu. The four games are kept in
separate folders so their pages, scripts, and assets do not overwrite each
other:

- `games/tiny-turntles/` — Tiny Turntles memory game
- `games/calculator/` — Bomb Calculator
- `games/fishing/` — Žvejonė fishing game
- `games/anatomist/` — Anatomo dirbtuvės, an Aristotle anatomy game

The old personal-data form branch is not included.

## FTP deployment

Upload the contents of this repository to the website's document root and
preserve the folder structure. Open the site root (or its `index.html` file) to
show the game menu. The game links are relative, so the site can also live in a
subfolder of the domain.

The Tiny Turntles game works as a static site, but saving leaderboard scores
requires PHP support and write permission for the JSON files in
`games/tiny-turntles/data/`. Without that, the static leaderboard files can be
read but new scores cannot be saved.
