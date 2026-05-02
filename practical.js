const express = require('express');
const app = express();
const router = express.Router();
const URL = require('./database');
const { v4: uuidv4 } = require('uuid');

app.use(express.json());
app.use('/', router);

router.post('/shorten', async (req, res) => {
  const shortId = uuidv4().slice(0, 8);
  const data = await URL.create({
    originalUrl: req.body.originalUrl,
    shortId
  });
  res.status(201).json(data);
});

router.get('/:id', async (req, res) => {
  const data = await URL.findOne({ shortId: req.params.id });
  if (!data) return res.status(404).send('Not found');
  data.clickCount++;
  await data.save();
  res.redirect(data.originalUrl);
});

router.patch('/:id', async (req, res) => {
  const updated = await URL.findOneAndUpdate(
    { shortId: req.params.id },
    { $set: req.body },
    { new: true }
  );
  res.json(updated);
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});