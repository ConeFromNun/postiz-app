# Come From Nothing Newsletter

Custom newsletter signup page styled to match [comefromnothing.com](https://comefromnothing.com).

## Fields

Same questions as the Google Form:

1. Primary email
2. Network branch (Fans / Producers / Artist / Branding and Music Industry)
3. Content interests (multi-select)
4. Journey / what brought you here

Submissions are stored in the app Postgres database (`subscribers` table).

## Local

```bash
cd cfn-newsletter
npm install
env -u DATABASE_URL npm run dev
```

Open http://localhost:4310
