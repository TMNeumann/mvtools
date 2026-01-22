const express = require('express')
const router = express.Router()
const users_functions = require('../methodsMysql/users_functions')
const checkAuthenticated = require('./functions/checkAuthenticated')
const checkAuthority = require('./functions/checkAuthority')
const checkUserSessionId = require('./functions/checkUserSessionId')
const bcrytp = require('bcryptjs')
const passwordHash = require('password-hash')

router.get('/', checkAuthenticated, checkAuthority(1), async (req, res) => {
    const user = await users_functions(req.session.passport.user, 'searchById');
    const usersList = await users_functions('', 'searchAll')
    let pageVariables = {}
    pageVariables.name = user.name
    pageVariables.username = user.username;
    pageVariables.userAccess = user.access;
    pageVariables.userImg = user.img
    pageVariables.userId = user.id;
    pageVariables.title = 'Usuários'
    pageVariables.usersList = usersList
    res.render('users/users.ejs', pageVariables)
})

router.get('/novo', checkAuthenticated, checkAuthority(1), async (req, res) => {
    try {
        const user = await users_functions(req.session.passport.user, 'searchById');
        let pageVariables = {}
        pageVariables.username = user.name;
        pageVariables.userAccess = user.access;
        pageVariables.userImg = user.img
        pageVariables.userId = user.id;
        pageVariables.message = ''
        pageVariables.title = 'Cadastrar Usuário';
        res.render('users/new.ejs', pageVariables)
    } catch (error) { console.log(error) }
})

router.get('/editar', (req, res) => {
    res.redirect('/')
})

router.get('/editar/:id', checkAuthenticated, checkUserSessionId, async (req, res) => {
    try {
        let pageVariables = {}
        const user = await users_functions(req.session.passport.user, 'searchById')
        pageVariables.name = user.name
        pageVariables.username = user.username;
        pageVariables.userAccess = user.access;
        pageVariables.userImg = user.img
        pageVariables.userId = user.id;
        pageVariables.title = 'Editar';
        pageVariables.message = ''
        data = req.params.id
        const userData = await users_functions(data, 'searchById')
        if(userData){            
            pageVariables.title = 'Editar'
            pageVariables.id = data
            pageVariables.username = userData.username
            pageVariables.name = userData.name
            pageVariables.lastname = userData.lastname
            pageVariables.email = userData.email
            pageVariables.origin = userData.origin
            pageVariables.access = userData.access
            res.render('users/edit.ejs', pageVariables)
        }
        else {
            res.status(404).json({ message: err.message })
        }
    } catch (error) { console.log(error) }
})

router.get('/alterasenha/:id', checkAuthenticated, checkUserSessionId, async (req, res) => {
    try {
        let pageVariables = {}
        const loggeduser = await users_functions(req.session.passport.user, 'searchById');
        
        pageVariables.name = loggeduser.name
        pageVariables.username = loggeduser.username;
        pageVariables.userAccess = loggeduser.access;
        pageVariables.userImg = loggeduser.img
        pageVariables.userId = loggeduser.id;
        pageVariables.message = ''
        pageVariables.title = 'Alterar Senha';
        data = req.params.id
        const user = await users_functions(data, 'searchById')
        const userData = {
            name: user.name,
            lastName: user.lastName,
            id: user.id
        }
        if(userData){
            pageVariables.userData = userData;
            res.render('users/changePassword.ejs', pageVariables)
        }
        else {
            res.status(404).json({ message: err.message })
        }
    } catch (error) { console.log(error) }
})

router.get('/recupera', (req, res) => {
    let pageVariables = {}
        pageVariables.username = 'anonymous';
        pageVariables.userAccess = 3;
        pageVariables.userId = '';
        pageVariables.title = 'Recuperação de senha';
        pageVariables.message = ''
    res.render('users/recover.ejs', pageVariables )
})

router.get('/perfil/:id', checkAuthenticated, checkUserSessionId, async (req, res) => {
    try {
        let pageVariables = {}
        const user = await users_functions(req.session.passport.user, 'searchById');
        
        pageVariables.name = user.name
        pageVariables.username = user.username;
        pageVariables.userAccess = user.access;
        pageVariables.userImg = user.img
        pageVariables.userId = user.id;
        pageVariables.title = 'Usuário';
        pageVariables.message = ''
        data = req.params.id
        const userData = await users_functions(data, 'searchById')
        if(userData){
            pageVariables.usersList = [userData]
            pageVariables.title = 'Perfil'
            res.render('users/users.ejs', pageVariables)
        }
        else {
            res.redirect('/')
        }
    } catch (error) {
        console.log(error)
    }
})

router.post('/newUser', checkAuthenticated, checkAuthority(1), async (req, res) => {
    const data = req.body
    let msg
    let status = 0
    try {
        const salted = bcrytp.genSaltSync(13)
        const hashed = bcrytp.hashSync(data.password, salted)
        const searchByUserName = await users_functions(data.username, 'searchByUserName') 
        const searchByEmail = await users_functions(data.email, 'searchByEmail') 
        if ( !searchByUserName && !searchByUserName) {
            data.password = hashed;
            const newUser = await users_functions(data, 'new');
            if (newUser) {
                msg = 'Cadastrado com sucesso'
                status = 1
            }
        } else if (searchByEmail) { 
            msg = 'Email já cadastrado'
        } else if (searchByUserName) {
            msg = 'Username já cadastrado'
        }
        res.json({msg, status})
    } catch (error) { 
        console.log(error) 
    }
})

// edit user
router.post('/editUser', checkAuthenticated, async (req, res) => {
    try {
        const data = req.body
        let msg
        let status = 0
        if (data.id !== null) {
            const updateUser = req.session.passport.user
            data.updateUser = updateUser
            const dbReturn = await users_functions(data, 'update');
            if (dbReturn) {
                msg = 'Cadastro alterado com sucesso'
                status = 1
                res.json({msg, status})
            } else {
                msg = 'Erro ao alterar cadastro'
                res.json({msg, status})
            }
        } else {
            msg = 'Usuário não encontrado'
            res.json({msg, status})
        }
    } catch (error) {
        console.log(error)
    }
})
// search for  name
router.post('/searchforName', checkAuthenticated, async (req, res) => {
    try {
        const data = req.body.user
        const usersList = await users_functions(data, 'searchByName')
        if (usersList) {
            res.json(JSON.stringify(usersList))
        } else {
            res.json('Nenhum usuario encontrado')
        }
    }
    catch (err) {
        res.status(500).json({ message: err.message })
    }
})
// deactivate user
router.post('/activechange', checkAuthenticated, checkAuthority(1), async (req, res) => {
    try {
        const data = req.body.id
        let status = 0
        const checkStatus = await users_functions(data, 'searchById')
        if(checkStatus.active === false) {
            activateUser = await users_functions(data, 'activateUser')
            if(activateUser) status = 1 
        }
        else {
            deactivateUser = await users_functions(data, 'deactivateUser')
            if(deactivateUser) status = 0
        }
        res.json({ status })
    } catch (error) {
        console.log(error)
    }
})
// delete user
router.post('/delete', checkAuthenticated, checkAuthority(0), async (req, res) => {
    try {
        const data = req.body
        let msg
        let status = 0
        const deleteUser = await users_functions(data.id, 'delete')
        if(deleteUser) {
            msg = 'Usuário removido com sucesso'
            status = 1
        }
        else {
            msg = 'Erro ao remover usuário'
        }
        res.json({ msg, status })
    } catch (error) {
        console.log(error)
    }
})
// altera a senha
router.post('/changePassword', checkAuthenticated,  async (req, res) => {
    try {
        const data = req.body;
        const sessionUser =  await users_functions(req.session.passport.user, 'searchById')
        const salted = bcrytp.genSaltSync(13)
        const hashed = bcrytp.hashSync(data.password, salted)
        data.password = hashed;
        const dbReturn = await users_functions(data, 'changePassword')
        if (dbReturn && sessionUser.id == data.id) {
            req.session.destroy();
            res.redirect('/')
        } else res.redirect('/usuarios')
    } catch (error) {
        console.log(error)
    }
})

// recupera senha 
router.post('/recoverpassword', async (req, res) => {
    try {
        if(req){}
        let msg 
        let status = 0
        const typedEmail = req.body.email;
        const user = await users_functions(typedEmail, 'searchByEmail')
        const now = Date.parse(new Date())
        const plus1hour = Date.parse(new Date(new Date(user.updatedAt) )) + 60*60000
        if (user) {
            if (user.resetID.length === 0 || user.resetID.length > 0 && now > plus1hour) {
                const username = user.name
                const userMail = user.email
                const serverMail = 'naoresponda@funbeca.com.br'
                const serverPasswordMail = '77*6gCxt'
                const { v4: uuidv4 } = require('uuid')
                const resetId = uuidv4()
                const resetLink = `http://192.168.150.71:3000/reset?${resetId}`
                dataBody = { 
                    email: userMail,
                    newID: resetId
                }
                const insertTemporaryID = await users_functions(dataBody, 'updateResetId')
                const transporter = nodeMailder.createTransport({
                    host: 'smtp.funbeca.com.br',
                    port: 587,
                    auth: { user: serverMail, pass: serverPasswordMail}
                })
                transporter.sendMail({
                    from: serverMail,
                    to: userMail,
                    subject: 'password Recovery',
                    html: `<html><h1>HNSA - Sistema de relatórios</h1><p>Prezado(a) ${username}</p><br><br><p>Sua solicitação para gerar um código de acesso foi processada. Para acessar o sistema, clique em: <a href="${resetLink}">${resetLink}</a></p><br><br><p>Note que você ainda pode acessar o sistema com a sua senha atual.</p><br><br><p>Atenciosamente,</p><br><br><p>Informatica HNSA .</p></html>`
                }).then( info=> {
                    console.log(info)
                    msg = 'Email enviado'
                    status = 1
                }).catch( error => {
                    console.log(error)
                })
            } else {
                msg = 'Email já enviado. Aguarde alguns minutos e tente novamente'
            }
        } else {
            msg = 'Usuário não encontrado'
        }
        res.json({msg, status})
    } catch (error) { console.log(error) }
})

module.exports = router