const express = require('express');
const router = express.Router();
const mysqlFunctions = require('../methodsMysql/dbFunctions');
const passwordHash = require('password-hash');
const render = require('ejs');
const checkAuthenticated = require('./functions/checkAuthenticated');

router.get('/', checkAuthenticated, async (req, res) => {
    try {
        if(req.session.passport){
            const user = await mysqlFunctions(req.session.passport.user, 'searchById');
            userName = user.name;
            userType = user.type;
        }else {
            userName = '';
            userType = 3;
        }
        res.render('change.ejs', { userName, userType, title: 'changePassword' });
    } catch (error) { console.log(error) }
    
})

router.post('/', checkAuthenticated, async (req, res) => {
    try {
        const user = req._passport.session.user;
        if(req.body.password === req.body.confirmPassword){
            const hashedPassword = await passwordHash.generate(req.body.password)
            dataBody = { 
                user,
                hashedPassword
            }
            const changePassword = await mysqlFunctions(dataBody, 'changePassword')
            if (changePassword) { res.redirect('/login') }
        }
    } catch (error) { console.log(error) }
})
module.exports = router