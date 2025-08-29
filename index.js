// index.js
const express = require('express');
const app = express();

app.use(express.json());

function isAlpha(str) { return /^[A-Za-z]+$/.test(str); }
function isNumeric(str) { return /^\d+$/.test(str); }

app.post('/bfhl', (req, res) => {
  try {
    const input = req.body && Array.isArray(req.body.data) ? req.body.data : [];

    const even_numbers = [];
    const odd_numbers = [];
    const alphabets = [];
    const special_characters = [];
    let letters = [];
    let sum = 0n;

    for (const item of input) {
      const s = String(item);

      if (isNumeric(s)) {
        const n = BigInt(s);
        sum += n;
        if ((n % 2n) === 0n) even_numbers.push(s);
        else odd_numbers.push(s);
        continue;
      }

      if (isAlpha(s)) {
        alphabets.push(s.toUpperCase());
        letters.push(...s);
        continue;
      }

      // Mixed / special tokens
      const onlyLetters = s.match(/[A-Za-z]/g);
      if (onlyLetters) letters.push(...onlyLetters);
      special_characters.push(s);
    }

    const reversed = letters.reverse();
    const concat_string = reversed.map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase())).join('');

    const fullName = (process.env.FULL_NAME || 'john_doe').toLowerCase().replace(/\s+/g, '_');
    const dob = process.env.DOB_DDMMYYYY || '17091999';
    const email = process.env.EMAIL || 'john@xyz.com';
    const roll = process.env.ROLL_NUMBER || 'ABCD123';

    res.status(200).json({
      is_success: true,
      user_id: `${fullName}_${dob}`,
      email: email,
      roll_number: roll,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string
    });
  } catch (err) {
    res.status(200).json({ is_success: false, message: err.message });
  }
});

app.get('/', (_req, res) => res.send('OK'));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server listening on ${port}`));
