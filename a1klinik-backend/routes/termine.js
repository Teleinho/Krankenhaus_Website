const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', (req, res) => {
    db.query(`
        SELECT 
            t.id, t.datum, t.uhrzeit, t.grund, t.status,
            p.vorname, p.nachname, p.email AS patient_email, p.telefon
        FROM termine t
        LEFT JOIN patienten p ON t.patient_id = p.id
        ORDER BY t.datum ASC
    `, (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results);
    });
});

router.post('/', (req, res) => {
    const { vorname, nachname, email, telefon, datum, uhrzeit, grund } = req.body;

    console.log('Termin Daten:', req.body); // debug

    db.query(
        'INSERT INTO patienten (vorname, nachname, email, telefon) VALUES (?, ?, ?, ?)',
        [vorname, nachname, email, telefon],
        (err, result) => {
            if (err) {
                console.log('Patient Fehler:', err);
                return res.status(500).json({ error: err });
            }
            const patient_id = result.insertId;
            console.log('Patient erstellt mit ID:', patient_id);

            db.query(
                'INSERT INTO termine (patient_id, arzt_id, datum, uhrzeit, grund) VALUES (?, 1, ?, ?, ?)',
                [patient_id, datum, uhrzeit, grund],
                (err2, result2) => {
                    if (err2) {
                        console.log('Termin Fehler:', err2);
                        return res.status(500).json({ error: err2 });
                    }
                    res.json({ message: '✅ Termin gebucht!', id: result2.insertId });
                }
            );
        }
    );
});

router.put('/:id', (req, res) => {
    const { status } = req.body;
    db.query('UPDATE termine SET status = ? WHERE id = ?',
        [status, req.params.id], (err) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: '✅ Status aktualisiert!' });
    });
});

router.delete('/:id', (req, res) => {
    db.query('DELETE FROM termine WHERE id = ?', [req.params.id], (err) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: '✅ Termin gelöscht!' });
    });
});

module.exports = router;