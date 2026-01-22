const express = require('express');
const router = express.Router();
const passport = require('passport');
const session = require('express-session');
const cleanResetId = require('../routes/functions/cleanResetId');
const users_functions = require('../methodsMysql/users_functions');
const checkAuthenticated = require('./functions/checkAuthenticated');
const checkNotAuthenticated = require('./functions/checkNotAuthenticated');

router.get('/', checkAuthenticated, async (req, res) => {
    try {
        // authentication part
        let pageVariables = {}
        if(req.session.passport){
            const user = await users_functions(req.session.passport.user, 'searchById')
            cleanResetId(user.id);
            pageVariables.userName = user.name;
            pageVariables.username = user.username;
            pageVariables.userAccess = user.access;
            pageVariables.userImg = user.img
            pageVariables.userId = user.id;
            pageVariables.title = 'MVTools';
            res.render('home.ejs', pageVariables)
        }
    } catch (error) { console.log(error) }
})

router.post('/', checkNotAuthenticated, 
    passport.authenticate('local', {
        successRedirect: '/home',
        failureRedirect: '/login',
        failureFlash: true
    })
)
module.exports = router