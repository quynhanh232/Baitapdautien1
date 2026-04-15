const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
const path = require('path');

const app = express();
const port = 3000;

// Thay thế bằng token bot và chat ID của bạn
const BOT_TOKEN = '8680911256:AAEZsf8AqBfVH9oo0n6JUdyz8gs6Nc-R3Dw';
const CHAT_ID = '852973965';

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from the current directory
app.use(express.static(path.join(__dirname)));

// Cho phép CORS để frontend có thể gửi request
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  next();
});

app.post('/send-message', async (req, res) => {
  const { name, message } = req.body;
  if (!name || !message) {
    return res.status(400).json({ error: 'Tên và lời nhắn là bắt buộc.' });
  }

  const text = `Tên: ${name}\nLời nhắn: ${message}`;

  try {
    const response = await axios.post(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      chat_id: CHAT_ID,
      text: text,
    });
    res.json({ success: true, message: 'Lời nhắn đã được gửi thành công!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Không thể gửi lời nhắn.' });
  }
});

app.listen(port, () => {
  console.log(`Server đang chạy tại http://localhost:${port}`);
});