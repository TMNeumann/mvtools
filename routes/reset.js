const express = require('express');
const router = express.Router();

const passwordHash = require('password-hash');
const session = require('express-session');
const mysqlFunctions = require('../methodsMysql/dbFunctions');
const render = require('ejs');

router.get('/', async (req, res) => {
    try {
        const url = req.url.split('?');
        const temporaryID = url[1]
        const user = await mysqlFunctions(temporaryID, 'searchResetId');
        if (user) {
            res.render('reset.ejs', { msg: '', userType: 3, userName: '', title: 'reset password', resetID: user.resetID })
        }
        res.redirect('/login')
    } catch (error) { console.log(error) }
})

router.post('/', async (req, res) => {
    try {
        const hashedPassword = await passwordHash.generate(req.body.password)
        const resetID = req.body.resetID;
        const user = await mysqlFunctions(resetID, 'searchResetId');
        console.log(req.body)
        if(req.body.password !== req.body.confirmPassword){
            console.log('req')
            res.render('reset.ejs', { msg: `passords don't match`, userType: 3, userName: '', title: 'reset password', resetID })
        }
        else {
            if (user) {            
                data = {
                    id: user.id,
                    password: hashedPassword,
                }
                console.log(data)
                const newPasswordSuccess = await mysqlFunctions(data, 'resetPassword')
                if (newPasswordSuccess) res.redirect('/login')
            }
            else {
                res.redirect('/login')
            }
        } 
    } catch (error) { console.log(error) }
})
module.exports = router