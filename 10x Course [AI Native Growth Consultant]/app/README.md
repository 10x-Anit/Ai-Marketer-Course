# AI Native Growth Consultant App

This is a static learner progress app. No server is required.

## Learner Use

Open `index.html` directly in a browser.

Progress is saved locally in the learner's browser using `localStorage`.

## Mentor Demo Reset

Open `index.html?resetProgress=1` to clear progress for a demo.

Made `?resetProgress=1` clean itself safely if you ever use it for mentor demos.

After the reset runs, the app removes the reset parameter from the address bar so the normal learner URL is shown again.

## Note

The app itself works offline as local HTML/CSS/JS. The PNG download feature uses the online `html2canvas` CDN, so that export action needs internet access.

