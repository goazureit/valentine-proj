# Love Letters 2026 💕

A romantic website to deliver love letters with secret codes.

## Setup

```bash
npm install
npm start
```

## Adding New Letters

Edit `src/letters/index.js` and add new entries:

```javascript
'1225': {
  title: 'Christmas Love',
  date: 'December 25, 2026',
  content: `Your letter content here...`,
  signature: 'With all my love ♡'
}
```

## Deploy to GitHub Pages

1. Create a new repository on GitHub
2. Update `homepage` in `package.json` to: `"https://YOUR_USERNAME.github.io/REPO_NAME"`
3. Run:
```bash
npm run build
```
4. Push the `build` folder to the `gh-pages` branch or use GitHub Actions

## Example Codes

- `0214` - Valentine's Day letter (included as example)
