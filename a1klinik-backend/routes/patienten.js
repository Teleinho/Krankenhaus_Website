const express = require('express');
const router = express.Router();
const db = require('../db');

// Alle Patienten holen
router.get('/', (req, res) => {
    db.query('SELECT * FROM patienten', (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results);
    });
});

// Patient erstellen
router.post('/', (req, res) => {
    const { vorname, nachname, geburtsdatum, email, telefon, adresse } = req.body;
    db.query(
        'INSERT INTO patienten (vorname, nachname, geburtsdatum, email, telefon, adresse) VALUES (?, ?, ?, ?, ?, ?)',
        [vorname, nachname, geburtsdatum, email, telefon, adresse],
        (err, result) => {
            if (err) return res.status(500).json({ error: err });
            res.json({ message: '✅ Patient erstellt!', id: result.insertId });
        }
    );
});

// Patient löschen
router.delete('/:id', (req, res) => {
    db.query('DELETE FROM patienten WHERE id = ?', [req.params.id], (err) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: '✅ Patient gelöscht!' });
    });
});

module.exports = router;