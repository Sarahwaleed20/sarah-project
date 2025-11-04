const { db } = require('../db.js');

// POST /signup
const Signup = (req, res) => {
    const name = req.body.name;
    const email = req.body.email; 
    const password = req.body.password; 
    const role = 'user'; 

    if (!name|| !email|| !password) {
        return res.status(400).send('please provide name, email, and password.');
    }

    const query = `
    INSERT INTO USER (NAME, EMAIL, ROLE, PASSWORD)
    VALUES ('${NAME}', '${email}', '${role}', '${password}')
    `;

    db.run(query, (err) => {
        if (err) {
            console.log(err.message);
            if (err.message.includes('UNIQUE constraint')){
                return res.status(400).send('Email already exists. ');
            }
            return res.status(500).send('Database error.');
        }
    return res.status(200).send('Registration successful');
    })
};
