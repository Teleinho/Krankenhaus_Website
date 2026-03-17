const bcrypt = require('bcrypt');
const db = require('./db');

async function fixPasswords() {
    const hash1 = await bcrypt.hash('1312', 10);
    const hash2 = await bcrypt.hash('12345', 10);

    db.query('UPDATE personal SET passwort = ? WHERE email = ?', 
        [hash1, 'arzt@a1klinik.de'], (err) => {
        if (err) console.log('❌ Fehler:', err);
        else console.log('✅ Arzt Passwort aktualisiert!');
    });

    db.query('UPDATE personal SET passwort = ? WHERE email = ?', 
        [hash2, 'pflege@a1klinik.de'], (err) => {
        if (err) console.log('❌ Fehler:', err);
        else console.log('✅ Pflege Passwort aktualisiert!');
        process.exit();
    });
}

fixPasswords();