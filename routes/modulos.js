const express = require('express')
const router = express.Router()
const checkAuthenticated = require('./functions/checkAuthenticated')
const users_functions = require('../methodsMysql/users_functions')

router.get('/', checkAuthenticated, async (req, res) => {
    try {
        const user = await users_functions(req.session.passport.user, 'searchById');
        let pageVariables = {}
        pageVariables.userName = user.name;
        pageVariables.userAccess = user.access;
        pageVariables.userImg = user.img
        pageVariables.userId = user.id;
        pageVariables.title = 'Módulos'
        pageVariables.modulos = [
            { product: 'assistencial'},
            { product: 'exames'},
            { product: 'faturamento'}, 
            { product: 'internacao'},
        ]
        res.render('modulos/index.ejs', pageVariables)
    } catch (error) { console.log(error) }
}) 

router.use('/assistencial', require('./modulos/assistencial'))
router.use('/exames', require('./modulos/exames'))
router.use('/faturamento', require('./modulos/faturamento'))
router.use('/internacao', require('./modulos/internacao'))

module.exports = router