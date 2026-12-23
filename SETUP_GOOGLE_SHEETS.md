# Connect Google Sheets Class Scoreboard (Free, 2 Minutes)

Follow these steps to collect every student's **Name, Roll No, Section, Mode, Score, Grade, Time, and Unit Breakdown** automatically in a Google Sheet:

1. Go to [sheets.google.com](https://sheets.google.com) and create a new blank Sheet named **`Marririzi ICT Class Scores`**.
2. Click **Extensions → Apps Script**.
3. Delete the default `function myFunction() {}` code, paste the entire contents of [`google-apps-script.js`](google-apps-script.js), and click **Save**.
4. Click **Deploy → New deployment**.
5. Next to *Select type*, click the gear icon and choose **Web app**.
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
6. Click **Deploy** → **Authorize access** → pick your Google account → click *Advanced* → *Go to Untitled project (unsafe)* → **Allow**.
7. Copy the generated **Web app URL** (it starts with `https://script.google.com/macros/s/...` and ends with `/exec`).
8. Paste that URL into `GOOGLE_SHEET_URL` at the top of `app.js` (or send it in chat to have it wired up and pushed live automatically).

Once set, every time a student finishes a quiz, a new row appears in the **`Scores`** tab automatically.
