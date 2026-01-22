const express = require('express');
const router = express.Router();
const passwordHash = require('password-hash');
const session = require('express-session');
const mysqlFunctions = require('../methodsMysql/dbFunctions');
const render = require('ejs');

const checkAuthenticated = require('./functions/checkAuthenticated');

const checkAuthority = require('./functions/checkAuthority');

router.get('/', checkAuthenticated, checkAuthority, async (req, res) => {
    try {
        if(req.session.passport){
            const user = await mysqlFunctions(req.session.passport.user, 'searchById');
            userName = user.name;
            userType = user.type;
        }else {
            userName = '';
            userType = 3;
        }
        res.render('registra.ejs', { userName, userType, registerMessage: '', title: 'registra' })
    } catch (error) { console.log(error) }
})

router.post('/', checkAuthenticated, async (req, res) => {
    try {
        const hashedPassword = await passwordHash.generate(req.body.password)
        const data = req.body;
        const checkNew = await mysqlFunctions(data.email, 'searchByEmail')
        if(!checkNew) {
            data.password = hashedPassword;
            registerMessage = ''
            const dbReturn = await mysqlFunctions(data, 'new');
        } else {
            registerMessage = true
        }       
        res.render('registra.ejs', { registerMessage, title: 'registra'})
    } catch (error) { console.log(error) }
})
module.exports = router