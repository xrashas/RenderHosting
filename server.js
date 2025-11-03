const express = require('express');
const app = express();
const PORT = 3000;


app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Server Color Button</title>
      <style>
        #ClickButton {
          padding: 10px 20px;
          font-size: 16px;
          background-color: lightblue;
          border: none;
          cursor: pointer;
        }
      </style>
    </head>
    <body>
      <button id="ClickButton">Click me!</button>
      <div id="messages"></div>


      <script>
        const button = document.getElementById('ClickButton');
        const messages = document.getElementById('messages');


        button.addEventListener('click', async () => {
          const response = await fetch('/color');
          const data = await response.json();
          button.style.backgroundColor = data.color;


          // Append server-generated message
          const p = document.createElement('p');
          p.textContent = data.message;
          messages.appendChild(p);
        });
      </script>
    </body>
    </html>
  `);
});


app.get('/color', (req, res) => {
  const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16);
  const message = 'The button was clicked!';
  res.json({ color: randomColor, message });
});


app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});

