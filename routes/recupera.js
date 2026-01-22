const express = require('express');
const router = express.Router();
const session = require('express-session');
const mysqlFunctions = require('../methodsMysql/dbFunctions');
const nodeMailder = require('nodemailer');
const render = require('ejs');
const email = require('./functions/email');
const id = require('./functions/id')
router.get('/', (req, res) => {
    res.render('recover.ejs', { userName: '' , userType: 3, title: 'recover' } )
})

router.post('/', async (req, res) => {
    try {
        if(req){}
        const typedEmail = req.body.email;
        const user = await email(typedEmail);
        
        if (user !== null) {
            const parsedUser = JSON.parse(user);
            const userName = parsedUser.name;
            const userMail = parsedUser.email;
            const serverMail = 'informatica.hnsa@gmail.com';
            const serverPasswordMail = 'bkt5TZx15opOWyO%';
            const { v4: uuidv4 } = require('uuid');
            const resetId = uuidv4();
            const resetLink = `http://192.168.150.71:3000/reset?${resetId}`;

            dataBody = { 
                email: userMail,
                newID: resetId
            }
            const insertTemporaryID = await mysqlFunctions(dataBody, 'updateResetId');
            // console.log(insertTemporaryID)
            const transporter = nodeMailder.createTransport({
                host: 'smtp.gmail.com',
                port: 587,
                auth: { user: serverMail, pass: serverPasswordMail}
            })
            transporter.sendMail({
                from: serverMail,
                to: userMail,
                subject: 'password Recovery',
                html: `<html><h1>HNSA - Sistema de relatórios</h1><p>Prezado(a) ${userName}</p><br><br><p>Sua solicitação para gerar um código de acesso foi processada. Para acessar o sistema, clique em: <a href="${resetLink}">${resetLink}</a></p><br><br><p>Note que você ainda pode acessar o sistema com a sua senha atual.</p><br><br><p>Atenciosamente,</p><br><br><p>Informatica HNSA .</p></html>`
            }).then( info=> {
                res.send(info)
            }).catch( error => {
                console.log(error)
            })
            res.redirect('/await')
        }
        else { res.redirect('/login') } 
    } catch (error) { console.log(error) }
})
module.exports = router