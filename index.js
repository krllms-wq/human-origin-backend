const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Простейший endpoint /verify/:proof
const proofs = new Map();

app.post('/proof', (req, res) => {
    const { proof, timestamp } = req.body;
    proofs.set(proof, { timestamp });
    res.json({ status: 'ok' });
});

app.get('/verify/:proof', (req, res) => {
    const proof = req.params.proof;
    if (proofs.has(proof)) {
        res.json({ valid: true, timestamp: proofs.get(proof).timestamp });
    } else {
        res.json({ valid: false });
    }
});

// ВАЖНО: сервер слушает порт
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
