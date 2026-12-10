# Lars' Bag Game Night: Jackbox Picker

A one-page site where friends browse the 26 games in Jackbox Party Packs 2, 3, 4, 6, 8 and 9 (games with more than one version, like Fibbage, get one card) and hit 🎉 Let's play! on the ones that sound fun. Votes are anonymous and save on their own. The page shows the group's favorites at the top.

It's built from two free pieces:

- **GitHub Pages** hosts the page.
- **A Google Sheet you own** stores the votes, through a short Apps Script attached to it.

Setup takes about 10 minutes.

## Part 1: The votes sheet

1. Make a blank Google Sheet, for example "Lars Bag Game Night".
2. Go to **Extensions > Apps Script**, replace the starter code with the contents of `votes.gs` from this repo, and save.
3. Click **Deploy > New deployment**, choose **Web app**, set "Execute as" to **Me** and "Who has access" to **Anyone**, then **Deploy**.
4. Authorise it when Google asks. You'll see an "unverified app" warning, which is normal for your own script: click **Advanced**, then **Go to project**, then **Allow**.
5. Copy the **Web app URL** (it ends in `/exec`) and paste it into `index.html` near the top of the `<script>` section:

```js
const SCRIPT_URL = "https://script.google.com/macros/s/.../exec";
```

Until the link is filled in, the page still works, but votes stay on each person's device. An orange "Host setup needed" note shows at the top as a reminder.

If you later edit the script, use **Deploy > Manage deployments**, edit the existing one and pick **New version**, so the link stays the same.

## Part 2: GitHub Pages (hosts the page)

1. Create a new **public** repository at [github.com/new](https://github.com/new), for example `lars-bag-game-night`.
2. Click **Add file > Upload files**. Drag in `index.html` (and this README if you want), then click **Commit changes**.
3. Go to **Settings > Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main** and folder to **/ (root)**. Click **Save**.
4. After a minute or two, your link appears at the top of that page: `https://YOUR-USERNAME.github.io/lars-bag-game-night/`

Share that link in Discord. That's all your friends need.

## Good to know

- **No names, no logins.** Each browser gets a random ID. If someone changes their picks, their new vote replaces their old one instead of being counted twice.
- **The tally is live.** Votes land in the sheet within a second or two, one row per person. The page re-checks every 2 minutes, and there's a Refresh button.
- **It runs on trust.** Someone using two browsers could vote twice. That's fine for friends.
- **Reset for the next game night:** in the votes sheet, delete every row except the header row.
- **Editing the game list:** each game is one line in the `GAMES` list in `index.html`: name, pack, player range, vibe tags, emoji art and description. To add a pack, add a line to `PACKS` and its games to `GAMES`.

## Your host settings (top of the `<script>` in index.html)

**Host's favorites.** Add one line per game with your reason. They show at the top of the page in the order you list them, and their cards get a "⭐ Host fave" badge:

```js
const HOST_FAVORITES = [
  { game: "tmp",  why: "The final escape round gets everyone screaming." },
  { game: "poll", why: "Teams, plus finding out what your friends really think." },
];
```

The comment above that list has every game's id.

**Version we'll play.** Fibbage, Quiplash and Trivia Murder Party each come in more than one version but get one card. Each card has a small 🎮 line showing which pack to launch. For these three it lists every pack they're in until you name the version you'll play. Then it shows that version and its pack, for example "Fibbage 4 · Pack 9":

```js
const VERSION_TO_PLAY = { fib: "Fibbage 4", qp: "Quiplash 2", tmp: "Trivia Murder Party 2" };
```

**Game images.** Every game has its logo in the `images` folder, named by game id (for example `images/tmp.webp`). To swap one, upload a new file with the same name. Wide banner images fill the card. Logos with a see-through background are shown whole on a light panel; those ids are listed in `LOGO_STYLE`.

## Host view

Friends see the games, the vibe filters, "Only my picks" and "Most popular first". The filters for player count and pack are hidden from them.

Add `?host` to the end of the link to get those filters too:
`https://ashleycnichols.github.io/lars-bag-game-night/?host`

*This is a fan-made page and isn't affiliated with Jackbox Games.*
