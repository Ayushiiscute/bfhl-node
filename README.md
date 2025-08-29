
# BFHL REST API (Node.js + Express)

## Run locally
```bash
npm install
# (optional) cp .env.example .env  # then fill values
node index.js
# POST http://localhost:3000/bfhl
```

## POST /bfhl
Body:
```json
{ "data": ["a","1","334","4","R","$"] }
```

Returns status 200 with:
- `is_success` (true/false)
- `user_id` -> `<full_name>_<ddmmyyyy>` (full name lowercased, spaces become `_`)
- `email`, `roll_number`
- `odd_numbers`, `even_numbers` (numbers as **strings**)
- `alphabets` (uppercased)
- `special_characters`
- `sum` (string)
- `concat_string` (reverse of all letters in alternating caps)

## Deploy (Render)
1. Push this folder to a **public GitHub repo**.
2. Create a **Web Service** on [Render](https://render.com), choose Node.
3. Build Command: `npm install`
4. Start Command: `node index.js`
5. Set env vars: `FULL_NAME`, `DOB_DDMMYYYY`, `EMAIL`, `ROLL_NUMBER`.
6. After deploy, test: `POST https://<your-app>.onrender.com/bfhl`.
