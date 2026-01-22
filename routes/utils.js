const express = require('express')
const router = express.Router()
const checkAuthenticated = require('./functions/checkAuthenticated')
const favorites_functions = require('../methodsMysql/favorites_functions')
const listaDeRelatorios = require('./functions/listaDeRelatorios')

// favorite 
router.post('/savefavorite', checkAuthenticated, async (req, res) => {
    try {
        const data = req.body
        let status = 0
        if (data) {
            const user = req.session.passport.user
            data.user = user
            const favorite = await favorites_functions(data, 'searchByUserAndReport')
            if (!favorite) {
                let favorito = listaDeRelatorios().find(item => item.name === data.report)
                data.reportName = favorito.reportName
                data.modulo = favorito.modulo
                const dbReturn = await favorites_functions(data, 'new')
                if (dbReturn) {
                    status = 1
                } 
            }
        }
        res.json({ status})
    } catch (error) {
        console.log(error)
    }
})
router.post('/removefavorite', checkAuthenticated, async (req, res) => {
    try {
        const data = req.body
        let status = 0
        if (data) {
            const user = req.session.passport.user
            data.user = user
            const favorite = await favorites_functions(data, 'searchByUserAndReport')
            if (favorite) {
                const dbReturn = await favorites_functions(favorite.id, 'unfavorite')
                if (dbReturn) {
                    status = 1
                }
            }            
        } 
        res.json({ status })
    } catch (error) {
        console.log(error)
    }
})
module.exports = router