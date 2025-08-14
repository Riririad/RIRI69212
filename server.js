const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(express.static(__dirname));

app.post('/submit', (req, res) => {
    const data = req.body;
    fs.appendFileSync('commandes.json', JSON.stringify(data) + '\n');
    res.sendStatus(200);
});

app.listen(PORT, () => console.log(`Serveur démarré sur http://localhost:${PORT}`));
