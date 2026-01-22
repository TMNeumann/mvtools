const express = require('express');
const router = express.Router();
const passport = require('passport');
const session = require('express-session');
const users_functions = require('../methodsMysql/users_functions');
const render = require('ejs');

const checkNotAuthenticated = require('./functions/checkNotAuthenticated');

router.get('/', checkNotAuthenticated, async (req, res) => {
    try {
        if(req.session.passport){
            const user = await users_functions(req.session.passport.user, 'searchById');
            username = user.name;
            userType = user.type;
        }else {
            username = '';
            userType = 3;
        }
        res.render('login.ejs', { username, userType, title: 'login' })
    } catch (error) { console.log(error) }
})

router.post('/', checkNotAuthenticated, (req, res, next) => {
    // Log para debug
    console.log('Tentativa de login para:', req.body.username);
    
    passport.authenticate('local', (err, user, info) => {
        if (err) {
            console.error('Erro no authenticate:', err);
            return next(err);
        }
        
        if (!user) {
            console.log('Falha na autenticação:', info.message);
            req.flash('error', info.message || 'Falha na autenticação');
            return res.redirect('/login');
        }
        
        req.logIn(user, (err) => {
            if (err) {
                console.error('Erro no login:', err);
                return next(err);
            }
            console.log('Login bem-sucedido para:', user.username);
            return res.redirect('/home');
        });
    })(req, res, next);
});
module.exports = router