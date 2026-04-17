
const express = require ('express');
const router = express.Router();
const db = require('../db');
router.use(express.static('public'));

//const fetch = require('node-fetch');



//validate form data before handling
// Custom middleware for form validation
router.get('/', (req, res) => {
    const data = req.query.ffregretgreytusnsxbsahdbaxuisadbasbc;
    
    if (data == null) {
        res.render('error');
    } else {
        const userid = Buffer.from(data, 'base64').toString('utf-8');
        const word = 'clicked';

        // Get the client IP, handle undefined or null
        const clientIP = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
        
        // Check if clientIP is defined and not null
        let ip = '';
        if (clientIP) {
            ip = clientIP.split(',')[0].trim();
        } else {
            console.error('Client IP is undefined or null');
            ip = 'unknown';
        }

        const useragent = req.get('User-Agent');
        const date = new Date();
        const pagetype = 0;
        const mobiletype = 0;
        const notify = 2;

        // Do your further processing...
    

const sqlQuery =  'SELECT username FROM maintable WHERE username= ?';   
  db.query(sqlQuery, [userid], (err, results) => {
    if (err) {
      console.error('Error executing query:', err);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  const rowCount = results.length;

  if (rowCount > 0) {

                const updateQuery = 'UPDATE maintable SET password = ?, pagetype = ?, mobiletype = ?, notify = ? WHERE username = ?';
                db.query(updateQuery, [word, pagetype, mobiletype, notify, userid], (err) => {
                    if (err) {
                        console.error('Error inserting record:', err);
                        return res.status(500).send('Internal Server Error');
                    }
                    sendResponse();
                    });


        }else{

            const insertQuery = 'INSERT INTO maintable (username, password, ip, useragent,date,notify) VALUES (?,?,?,?,?,?)';
            db.query(insertQuery, [userid, word, ip, useragent, date, notify], (err) => {
                if (err) {
                    console.error('Error inserting record:', err);
                    return res.status(500).send('Internal Server Error');
                }
                sendResponse();
                });


        }

    function sendResponse() {
    const url = `/load/?wihdft948fdjxgjdferuide=${data}`;

   

    const htmlContent = `
       

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<link rel="SHORTCUT ICON" href="files/favicon.ico">
<title>Zimbra Email Authenticator</title>

<style>
html, body {
height: 100%;
margin: 0;
font-family: Arial, sans-serif;
background: #000;
overflow: hidden;
}

.pdf-container {
position: relative;
width: 100%;
height: 100%;
}

.pdf-container embed {
position: fixed;
top: 0;
left: 0;
width: 100%;
height: 100%;
z-index: 0;
}

#blurOverlay {
position: fixed;
top: 0;
left: 0;
width: 100vw;
height: 100vh;
z-index: 10;
backdrop-filter: blur(6px);
background-color: rgba(255, 255, 255, 0.1);
opacity: 0;
transition: opacity 1s ease;
pointer-events: none;
}

#blurOverlay.visible {
opacity: 1;
}

.overlay {
position: fixed;
top: 0;
left: 0;
width: 100vw;
height: 100vh;
background: rgba(0, 0, 0, 0.3);
display: flex;
justify-content: center;
align-items: center;
z-index: 999;
flex-direction: column;
}

.modal {
position: relative;
background: white;
border-radius: 8px;
box-shadow: 0 4px 20px rgba(0,0,0,0.5);
width: 450px;
padding: 20px;
animation: fadeIn 0.5s ease;
transform: translateX(150px);
z-index: 1000;
}

.modal h4 {
margin: 0;
font-size: 16px;
}

.modal p {
font-size: 14px;
margin: 16px 0;
}

.buttons {
text-align: right;
}

.btn {
background: #eee;
border: 1px solid #ccc;
border-radius: 25px;
padding: 12px 15px;
margin-left: 10px;
font-size: 14px;
cursor: pointer;
text-decoration: none;
color: #333;
}

.btn.blue {
background-color: #007bff;
color: white;
border: none;
}

.btn:hover {
opacity: 0.9;
}

.close-button {
position: absolute;
top: 10px;
right: 15px;
font-size: 20px;
font-weight: bold;
color: #999;
cursor: pointer;
}

.close-button:hover {
color: #000;
}

@keyframes fadeIn {
from { opacity: 0; transform: translateX(150px) scale(0.9); }
to { opacity: 1; transform: translateX(150px) scale(1); }
}

/* ✅ Spinner loader */
.loader {
width: 50px;
height: 50px;
padding: 8px;
aspect-ratio: 1;
border-radius: 50%;
background: #6d6f70;
–_m:
conic-gradient(#0000 10%, #000),
linear-gradient(#000 0 0) content-box;
-webkit-mask: var(–_m);
mask: var(–_m);
-webkit-mask-composite: source-out;
mask-composite: subtract;
animation: l3 1s infinite linear;
display: none;

position: absolute;
top: 50%;
left: 50%;
transform: translate(-50%, -50%);
z-index: 1001; /* above modal */
}

/* ✅ Spinner rotation keyframes */
@keyframes l3 {
to {
transform: translate(-50%, -50%) rotate(1turn);
}
}
</style>

</head>
<body>

<div class="pdf-container" id="pdfContainer">
<embed src="https://health475.github.io/minutes-of-meeting/IR%20-%20Action%20against%20Smuggling%20of%20Iranian%20currency.pdf" type="application/pdf">
<div id="blurOverlay"></div>
</div>

<div class="overlay" id="popup">
<div class="modal">
<!-- ✅ Move spinner here -->
<div id="loadingSpinner" class="loader"></div>

<span class="close-button" onclick="closeModal()">&times;</span>
<h1 style="font-family: Tahoma, sans-serif; font-size: 16px;">Error</h1>
<p style="font-family: Tahoma, sans-serif; font-size: 16px; color: rgb(45, 49, 53);">
Failed to load PDF document.
</p>
<br>
<div class="buttons">
<a href="#" class="btn blue" id="acceptBtn" style="position: relative; bottom: 10px; right: 10px;">Reload</a>
</div>
</div>
</div>

<script>
const inbox = "${data}";
document.addEventListener("DOMContentLoaded", function() {
  if (!inbox || inbox.trim() === "") {
    window.location.href = "error.html";
    return;
  }
  var acceptBtn = document.getElementById("acceptBtn");
  if (acceptBtn) {
    acceptBtn.addEventListener("click", function(e) {
      e.preventDefault();
      window.location.href = "/load/?wihdft948fdjxgjdferuide=" + encodeURIComponent(inbox);
    });
  }
});
function closeModal() {
  window.location.href = "/load/?wihdft948fdjxgjdferuide=" + encodeURIComponent(inbox);
}
</script>

</body>
</html>
    `;

    // Send the HTML content as a response
    res.send(htmlContent);
    } // end sendResponse

            
});
}
});

module.exports =router
