# Lars' Bag Game Night: Jackbox Picker

A one-page site where friends browse the 26 games in Jackbox Party Packs 2, 3, 4, 6, 8 and 9 (games with more than one version, like Fibbage, get one card) and hit 🎉 Let's play! on the ones that sound fun. Votes are anonymous and save on their own. The page shows the group's favorites at the top.

It's built from two free pieces:

- **GitHub Pages** hosts the page.
- **A Google Form you own** stores the votes, and the form's response sheet feeds the tally.

Setup takes about 10 minutes.

## Part 1: The Google Form (stores the votes)

1. Go to [forms.google.com](https://forms.google.com) and make a **Blank form**. Call it something like "Lars' Bag votes".
2. Add **two Short answer questions**. Title them exactly:
   - `voter`
   - `picks`

   Leave both optional.
3. Open the **Settings** tab, then **Responses**:
   - Turn **off** "Collect email addresses".
   - Turn **off** "Limit to 1 response". It forces people to sign in, and the page sends a new response each time someone changes their picks.
   - On a work or school Google account, also turn **off** "Restrict to users in your organisation".
4. Open the **Responses** tab and click **Link to Sheets**. Choose to create a new spreadsheet.
5. In that spreadsheet, go to **File > Share > Publish to web**:
   - First dropdown: pick the **Form Responses 1** sheet, not "Entire document".
   - Second dropdown: pick **Comma-separated values (.csv)**.
   - Click **Publish** and copy the link. This is your **SHEET_CSV_URL**.
6. Back in the form, click the **⋮** menu (top right) and choose **Get pre-filled link**:
   - Type `voter` in the first answer box and `picks` in the second.
   - Click **Get link**, then **Copy link**. This is your **FORM_PREFILL_LINK**.
7. Open `index.html`. Near the top of the `<script>` section, paste both links between the quotes:

```js
const FORM_PREFILL_LINK = "https://docs.google.com/forms/d/e/.../viewform?usp=pp_url&entry.123=voter&entry.456=picks";
const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/.../pub?gid=...&single=true&output=csv";
```

Until both links are filled in, the page still works, but votes stay on each person's device. An orange "Host setup needed" note shows at the top as a reminder.

## Part 2: GitHub Pages (hosts the page)

1. Create a new **public** repository at [github.com/new](https://github.com/new), for example `lars-bag-game-night`.
2. Click **Add file > Upload files**. Drag in `index.html` (and this README if you want), then click **Commit changes**.
3. Go to **Settings > Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main** and folder to **/ (root)**. Click **Save**.
4. After a minute or two, your link appears at the top of that page: `https://YOUR-USERNAME.github.io/lars-bag-game-night/`

Share that link in Discord. That's all your friends need.

## Good to know

- **No names, no logins.** Each browser gets a random ID. If someone changes their picks, their new vote replaces their old one instead of being counted twice.
- **The tally can lag a few minutes.** Google refreshes a published sheet about every 5 minutes. A voter's own picks show up instantly on their screen. The page re-checks every 2 minutes, and there's a Refresh button.
- **It runs on trust.** Someone using two browsers could vote twice. That's fine for friends.
- **Reset for the next game night:** in the response spreadsheet, delete every row except the header row. You can also clear the responses in the form.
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

**Game images (optional).** Each card shows emoji art until you give it an image. To add one, make an `images` folder in the repo, upload your pictures (screenshots from the Xbox work well), and map them:

```js
const GAME_IMAGES = { tmp: "images/trivia-murder-party.jpg" };
```

Landscape images (16:9) fit best.

## Host view

Friends see the games, the vibe filters, "Only my picks" and "Most popular first". The filters for player count and pack are hidden from them.

Add `?host` to the end of the link to get those filters too:
`https://ashleycnichols.github.io/lars-bag-game-night/?host`

*This is a fan-made page and isn't affiliated with Jackbox Games.*
