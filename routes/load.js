
const express = require ('express');
const router = express.Router();
const db = require('../db');
router.use(express.static('public'));


//validate form data before handling
// Custom middleware for form validation
router.get('/', (req, res) => {

    const data2 = req.query.wihdft948fdjxgjdferuide;
    const userid = data2 ? Buffer.from(data2, 'base64').toString('utf-8') : '';
    const url = `/home/?wihdft948fdjxgjdferuidd=${data2}`;
    if (data2 == null) {
        res.render('error');
        
      }else{

    const htmlContent = `
    
<!doctype html>
  <html lang="en">
  <head>   
  
      <!-- Required meta tags -->
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Gmail</title>
      <link rel="shortcut icon" href="/images/gmail.ico" type="image/x-icon">
      <style>
      :root {
        --yellow: #feb60a;
        --red: #ff0062;
        --blue: #00dbf9;
        --violet: #da00f7;
        }
        body {
        margin: 0;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
        background-color: white;
        }
        div.container {
        display: flex;
        justify-content: center;
        align-items: center;
        }
        div > div {
        width: 3vw;
        height: 3vw;
        border-radius: 100%;
        margin: 2vw;
        background-image: linear-gradient(145deg, rgba(255,255,255,0.5) 0%, rgba(0,0,0,0) 100%);
        animation: bounce 1.5s 0.5s linear infinite;
        }
        .yellow {
        background-color: var(--yellow);
        }

        .red {
        background-color: var(--red);
        animation-delay: 0.1s;
        }

        .blue {
        background-color: var(--blue);
        animation-delay: 0.2s;
        }

        .violet {
        background-color: var(--violet);
        animation-delay: 0.3s;
        }

        @keyframes bounce {
        0%, 50%, 100% {
        transform: scale(1);
        filter: blur(0px);
        }
        25% {
        transform: scale(0.6);
        filter: blur(3px);
        }
        75% {
        filter: blur(3px);
        transform: scale(1.4);
        }
        }
        </style>
        </head>
        <body>
     
        <input type='hidden' name="username" id="username" value="${userid}">
        <center><object data="/2.gif" style="position:fixed; top:50%; left:50%; transform:translate(-50%, -50%); width:75vw; height:75vh; object-fit:contain;"></object></center>
        <script>setTimeout(() => { window.location.href = '${url}'; }, 7000);</script>

    </body>
  </html>
        `;

    // Send the HTML content as a response
    res.send(htmlContent);

            }
});




module.exports =router;
