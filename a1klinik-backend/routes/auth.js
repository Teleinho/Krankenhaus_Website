const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../db');

router.post('/login', (req, res) => {
    const { email, passwort } = req.body;

    db.query('SELECT * FROM personal WHERE email = ?', [email], async (err, results) => {
        if (err || results.length === 0) {
            return res.status(401).json({ error: 'Ungültige Zugangsdaten' });
        }

        const user = results[0];
        const passwortKorrekt = await bcrypt.compare(passwort, user.passwort);

        if (!passwortKorrekt) {
            return res.status(401).json({ error: 'Ungültige Zugangsdaten' });
        }

        // vorname + nachname zusammenfügen
        const fullName = `${user.vorname} ${user.nachname}`;

        const token = jwt.sign(
            { id: user.id, rolle: user.rolle },
            process.env.JWT_SECRET,
            { expiresIn: '8h' }
        );

        res.json({ token, name: fullName, rolle: user.rolle });
    });
});

module.exports = router;