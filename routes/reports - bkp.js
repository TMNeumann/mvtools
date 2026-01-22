const express = require('express')
const router = express.Router()
const checkAuthenticated = require('./functions/checkAuthenticated')
const users_functions = require('../methodsMysql/users_functions')
const favorites_functions = require('../methodsMysql/favorites_functions')
const oracle_functions = require('../methodsOra/dbFunctions')
const moment = require('moment')

router.get('/', checkAuthenticated, async (req, res) => {
    try {
        const user = await users_functions(req.session.passport.user, 'searchById');
        let pageVariables = {}
        pageVariables.userName = user.name;
        pageVariables.userAccess = user.access;
        pageVariables.userImg = user.img
        pageVariables.userId = user.id;
        pageVariables.title = 'Relatórios'
        pageVariables.reports = [
            { name: 'Evoluções por Atendimento', code: 'evolucaoporatendimento'},
            { name: 'Prescrições por Atendimento', code: 'prescricaoporatendimento'},
            { name: 'Pacientes sem CNS por data de Nascimento', code: 'pacientesPorNascimento' },
            { name: 'Aferições por Atendimento', code: 'afericaoporatendimento'},
        ]
        res.render('reports/reports.ejs', pageVariables)
    } catch (error) { console.log(error) }
})

router.get('/prescricaoPorAtendimento', checkAuthenticated, async (req, res) => {
    try {
        const user = await users_functions(req.session.passport.user, 'searchById')
        const data = { user: user.id, report: 'prescricaoPorAtendimento' }
        const favorite = await favorites_functions(data, 'searchByUserAndReport')
        let pageVariables = {}
        pageVariables.userName = user.name;
        pageVariables.userAccess = user.access;
        pageVariables.userImg = user.img
        pageVariables.userId = user.id;
        pageVariables.title = 'Relatorio de Prescrições por Atendimento'
        pageVariables.report = 'prescricaoPorAtendimento'
        pageVariables.favorite = favorite
        res.render('reports/prescricaoPorAtendimento.ejs', pageVariables)
    } catch (error) { console.log(error) }        
})

router.get('/evolucaoPorAtendimento', checkAuthenticated, async (req, res) => {
    try {
        const user = await users_functions(req.session.passport.user, 'searchById')
        const data = { user: user.id, report: 'evolucaoPorAtendimento' }
        const favorite = await favorites_functions(data, 'searchByUserAndReport')
        let pageVariables = {}
        pageVariables.userName = user.name;
        pageVariables.userAccess = user.access;
        pageVariables.userImg = user.img
        pageVariables.userId = user.id;
        pageVariables.title = 'Relatorio de Evoluções por Atendimento'
        pageVariables.report = 'evolucaoPorAtendimento'
        pageVariables.favorite = favorite
        res.render('reports/evolucaoPorAtendimento.ejs', pageVariables)
    } catch (error) { console.log(error) }        
})


router.get('/pacientesPorNascimento', checkAuthenticated, async (req, res) => {
    try {
        const user = await users_functions(req.session.passport.user, 'searchById')
        const data = { user: user.id, report: 'pacientesPorNascimento' }
        const favorite = await favorites_functions(data, 'searchByUserAndReport')
        let pageVariables = {}
        pageVariables.userName = user.name;
        pageVariables.userAccess = user.access;
        pageVariables.userImg = user.img
        pageVariables.userId = user.id;
        pageVariables.title = 'Relatorio Pacientes por Nascimento'
        pageVariables.report = 'pacientesPorNascimento'
        pageVariables.favorite = favorite
        res.render('reports/pacientesPorNascimento.ejs', pageVariables)
    } catch (error) { console.log(error) }        
})


router.get('/afericaoPorAtendimento', checkAuthenticated, async (req, res) => {
    try {
        const user = await users_functions(req.session.passport.user, 'searchById')
        const data = { user: user.id, report: 'afericaoPorAtendimento' }
        const favorite = await favorites_functions(data, 'searchByUserAndReport')
        let pageVariables = {}
        pageVariables.userName = user.name;
        pageVariables.userAccess = user.access;
        pageVariables.userImg = user.img
        pageVariables.userId = user.id;
        pageVariables.title = 'Relatório de Aferições por Atendimento'
        pageVariables.report = 'afericaoPorAtendimento'
        pageVariables.favorite = favorite
        res.render('reports/afericaoPorAtendimento.ejs', pageVariables)
    } catch (error) { console.log(error) }        
})


router.post('/evolucaoPorAtendimento', checkAuthenticated, async (req, res) => {
    try {
        const data = req.body
        if (data) {
			const prestador = (new String(data.prestador)).toUpperCase();
			let tipo_prestador
            if (data.tipo_prestador === 'T') { tipo_prestador = '' }
            else { tipo_prestador = `AND prestador.cd_tip_presta = '${data.tipo_prestador}'` }
            const atendimento = data.atendimento
            const query = `SELECT paciente.nm_paciente, pre_med.cd_atendimento, paciente.nm_mae, paciente.dt_nascimento, atendime.dt_atendimento, atendime.cd_cid, convenio.nm_convenio, leito.ds_leito, leito.ds_enfermaria, pre_med.cd_pre_med, pre_med.ds_evolucao, tip_presta.nm_tip_presta, pre_med.dt_pre_med, pre_med.hr_pre_med, pre_med.nm_usuario, prestador.ds_codigo_conselho, atendime.dt_alta FROM pre_med, prestador, atendime, paciente, convenio, leito, tip_presta WHERE pre_med.cd_atendimento = '${atendimento}' AND pre_med.ds_evolucao IS NOT NULL AND prestador.cd_prestador = pre_med.cd_prestador ${tipo_prestador} AND prestador.nm_prestador LIKE '%${prestador}%' AND atendime.cd_atendimento = pre_med.cd_atendimento AND paciente.cd_paciente =  atendime.cd_paciente AND convenio.cd_convenio = atendime.cd_convenio AND leito.cd_leito = atendime.cd_leito AND tip_presta.cd_tip_presta = prestador.cd_tip_presta ORDER BY cd_pre_med DESC`

            const queryResult =  await oracle_functions.query(query);
			const datareport = await JSON.parse(queryResult)		
			if (datareport) {
				relatorio = JSON.stringify(datareport.rows);
			}
            res.json(relatorio)
        } 
    } catch (error) {
        console.log(error)
    }
    // 956375
})

router.post('/prescricaoPorAtendimento', checkAuthenticated, async (req, res) => {
    try {
        const data = req.body
        if (data) {
            const atendimento = data.atendimento;
            let tipo_prestador
            if (data.tipo_prestador === 'T') { tipo_prestador = '' }
            else { tipo_prestador = `AND prestador.cd_tip_presta = '${data.tipo_prestador}'` }
			const prestador = (new String(data.prestador)).toUpperCase();
            const query = `SELECT paciente.nm_paciente, pre_med.cd_atendimento, paciente.nm_mae, paciente.dt_nascimento, atendime.dt_atendimento, atendime.cd_cid, convenio.nm_convenio, leito.ds_leito, pre_med.cd_pre_med, itpre_med.qt_itpre_med, produto.ds_produto, tip_fre.ds_tip_fre, itpre_med.ds_itpre_med, pre_med.ds_evolucao, tip_presta.nm_tip_presta, unid_int.ds_unid_int, pre_med.dt_pre_med, pre_med.hr_pre_med, pre_med.ds_evolucao, pre_med.nm_usuario, prestador.ds_codigo_conselho, atendime.dt_alta FROM pre_med, itpre_med, tip_fre, produto, prestador, unid_int, atendime, paciente, convenio, leito, tip_presta WHERE pre_med.cd_atendimento = '${atendimento}' AND itpre_med.cd_pre_med = pre_med.cd_pre_med AND itpre_med.cd_tip_fre IS NOT null AND produto.cd_produto = itpre_med.cd_produto AND tip_fre.cd_tip_fre = itpre_med.cd_tip_fre AND prestador.nm_prestador LIKE '%${prestador}%' AND prestador.cd_prestador = pre_med.cd_prestador ${tipo_prestador} AND unid_int.cd_unid_int = pre_med.cd_unid_int AND atendime.cd_atendimento = pre_med.cd_atendimento AND paciente.cd_paciente =  atendime.cd_paciente AND convenio.cd_convenio = atendime.cd_convenio AND leito.cd_leito = atendime.cd_leito AND tip_presta.cd_tip_presta = prestador.cd_tip_presta ORDER BY cd_pre_med DESC`
            
            const queryResult =  await oracle_functions.query(query);
			const parsedQuery = await JSON.parse(queryResult)
            const rows = parsedQuery.rows

            const report = {}
            if (rows.length > 0) {
                const report_header = {
                    atendimento : rows[0].CD_ATENDIMENTO,
                    paciente : rows[0].NM_PACIENTE,
                    mae : rows[0].NM_MAE,
                    nascimento : moment(rows[0].DT_NASCIMENTO).format('DD/MM/YYYY'),
                    data_internacao : moment(rows[0].DT_ATENDIMENTO).format('DD/MM/YYYY'),
                    data_alta : moment(rows[0].DT_ALTA).format('DD/MM/YYYY'),
                    cid : rows[0].CD_CID,
                    convenio : rows[0].NM_CONVENIO,
                    leito : rows[0].DS_LEITO
                }
                const report_body = []
                let temp
                for (let i = 0; i < rows.length; i++) {
                    const itens = []
                    item = {
                        nome: rows[i].DS_PRODUTO,
                        quantidade: rows[i].QT_ITPRE_MED,
                        frequencia: rows[i].DS_TIP_FRE,
                    }
                    
                    if (temp === rows[i].CD_PRE_MED) {
                        for (let a = 0; a < report_body.length; a++) {
                            if (report_body[a].prescricao === rows[i].CD_PRE_MED) {
                                report_body[a].itens.push(item)
                            }
                        }
                    } else {
                        let row = {
                            paciente: rows[i].NM_PACIENTE,
                            prescricao: rows[i].CD_PRE_MED,
                            tipo_prestador: rows[i].NM_TIP_PRESTA,
                            setor: rows[i].DS_UNID_INT,
                            data_prescricao: moment(rows[i].DT_PRE_MED).format('DD/MM/YYYY'),
                            hora_prescricao: moment(rows[i].HR_PRE_MED).format('hh:mm'),
                            usuario: rows[i].NM_USUARIO,
                            conselho: rows[i].DS_CODIGO_CONSELHO,
                            itens: [item],
                            evolucao: rows[i].DS_EVOLUCAO
                        }
                        report_body.push(row)
                    }
                    temp = rows[i].CD_PRE_MED
                }
                report.report_header = report_header
                report.report_body = report_body
            }
            res.json(report)
        } 
    } catch (error) {
        console.log(error)
    }
    // 956375
})


router.post('/pacientesPorNascimento', checkAuthenticated, async (req, res) => {
    try {
        const data = req.body
        if (data) {
            const date_start = data.nascimento_inicio
            const date_end = data.nascimento_final
            let query
            if (data.cns_check) {
                query = `SELECT paciente.cd_paciente, paciente.cd_cidade, paciente.nm_paciente, paciente.dt_nascimento, paciente.nr_ddd_fone, paciente.nr_fone, paciente.nr_ddd_celular, paciente.nr_celular, paciente.nr_cns, cidade.nm_cidade FROM paciente, cidade WHERE paciente.tp_situacao = 'N' AND paciente.nr_cns IS null AND cidade.cd_cidade = paciente.cd_cidade AND paciente.dt_nascimento BETWEEN TO_DATE('${date_start} 12:53:00', 'YYYY-MM-DD HH24:MI:SS') AND TO_DATE('${date_end} 23:59:59', 'YYYY-MM-DD HH24:MI:SS') ORDER BY nm_paciente `
            } else {
                query = `SELECT paciente.cd_paciente, paciente.cd_cidade, paciente.nm_paciente, paciente.dt_nascimento, paciente.nr_ddd_fone, paciente.nr_fone, paciente.nr_ddd_celular, paciente.nr_celular, paciente.nr_cns, cidade.nm_cidade FROM paciente, cidade WHERE paciente.tp_situacao = 'N' AND cidade.cd_cidade = paciente.cd_cidade AND paciente.dt_nascimento BETWEEN TO_DATE('${date_start} 12:53:00', 'YYYY-MM-DD HH24:MI:SS') AND TO_DATE('${date_end} 23:59:59', 'YYYY-MM-DD HH24:MI:SS') ORDER BY nm_paciente `
            }
            const queryResult =  await oracle_functions.query(query);
			const datareport = await JSON.parse(queryResult)		
			if (datareport) {
				relatorio = JSON.stringify(datareport.rows);
			}
            res.json(relatorio)
        } 
    } catch (error) {
        console.log(error)
    }
    // 956375
})

router.post('/afericaoPorAtendimento', checkAuthenticated, async (req, res) => {
    try {
        const data = req.body
        if (data.atendimento) {
            let relatorio
            const atendimento = data.atendimento
            // const atendimento = 1165517
            const query = `SELECT coleta_sinal_vital.cd_coleta_sinal_vital, coleta_sinal_vital.nm_usuario, coleta_sinal_vital.data_coleta,   itcoleta_sinal_vital.valor,      sinal_vital.ds_sigla_sinal_vital, paciente.nm_paciente, paciente.dt_nascimento, convenio.nm_convenio, prestador.nm_prestador from coleta_sinal_vital, paciente, prestador, atendime, convenio, itcoleta_sinal_vital, sinal_vital WHERE itcoleta_sinal_vital.cd_coleta_sinal_vital = coleta_sinal_vital.cd_coleta_sinal_vital AND sinal_vital.cd_sinal_vital = itcoleta_sinal_vital.cd_sinal_vital AND atendime.cd_atendimento = coleta_sinal_vital.cd_atendimento AND paciente.cd_paciente = atendime.cd_paciente AND prestador.cd_prestador = atendime.cd_prestador AND convenio.cd_convenio = atendime.cd_convenio AND coleta_sinal_vital.cd_atendimento = ${atendimento} ORDER BY data_coleta desc, cd_coleta_sinal_vital, ds_sigla_sinal_vital desc`

            const queryResult =  await oracle_functions.query(query);
			const datareport = await JSON.parse(queryResult)
            
			if (datareport) {
				relatorio = JSON.stringify(datareport.rows);
			}
            res.json(relatorio)
        } else {            
            res.json(0)
        }
    } catch (error) {
        console.log(error)
    }
    // 956375
})

// router.post('/prescricaoDeNutricaoPorAtendimento', checkAuthenticated, async (req, res) => {
//     try {
//         const data = req.body
//         if (data) {
//             const atendimento = data.atendimento;
// 			const prestador = (new String(data.prestador)).toUpperCase();
//             const query = `SELECT paciente.nm_paciente, pre_med.cd_atendimento, paciente.nm_mae, paciente.dt_nascimento, atendime.dt_atendimento, atendime.cd_cid, convenio.nm_convenio, leito.ds_leito, pre_med.cd_pre_med, itpre_med.qt_itpre_med, produto.ds_produto, tip_fre.ds_tip_fre, itpre_med.ds_itpre_med, pre_med.ds_evolucao, tip_presta.nm_tip_presta, unid_int.ds_unid_int, pre_med.dt_pre_med, pre_med.hr_pre_med, pre_med.ds_evolucao, pre_med.nm_usuario, prestador.ds_codigo_conselho, atendime.dt_alta FROM pre_med, itpre_med, tip_fre, produto, prestador, unid_int, atendime, paciente, convenio, leito, tip_presta WHERE pre_med.cd_atendimento = '${atendimento}' AND itpre_med.cd_pre_med = pre_med.cd_pre_med AND itpre_med.cd_tip_fre IS NOT null AND produto.cd_produto = itpre_med.cd_produto AND tip_fre.cd_tip_fre = itpre_med.cd_tip_fre AND prestador.nm_prestador LIKE '%${prestador}%' AND prestador.cd_prestador = pre_med.cd_prestador AND prestador.cd_tip_presta = '9' AND unid_int.cd_unid_int = pre_med.cd_unid_int AND atendime.cd_atendimento = pre_med.cd_atendimento AND paciente.cd_paciente =  atendime.cd_paciente AND convenio.cd_convenio = atendime.cd_convenio AND leito.cd_leito = atendime.cd_leito AND tip_presta.cd_tip_presta = prestador.cd_tip_presta ORDER BY cd_pre_med DESC`
            
//             const queryResult =  await oracle_functions.query(query);
// 			const parsedQuery = await JSON.parse(queryResult)
//             const rows = parsedQuery.rows

//             const report = {}
//             if (rows) {
//                 const report_header = {
//                     atendimento : rows[0].CD_ATENDIMENTO,
//                     paciente : rows[0].NM_PACIENTE,
//                     mae : rows[0].NM_MAE,
//                     nascimento : moment(rows[0].DT_NASCIMENTO).format('DD/MM/YYYY'),
//                     data_internacao : moment(rows[0].DT_ATENDIMENTO).format('DD/MM/YYYY'),
//                     data_alta : moment(rows[0].DT_ALTA).format('DD/MM/YYYY'),
//                     cid : rows[0].CD_CID,
//                     convenio : rows[0].NM_CONVENIO,
//                     leito : rows[0].DS_LEITO
//                 }
//                 const report_body = []
//                 for (let i = 0; i < rows.length; i++) {
//                     let row = {
//                         paciente: rows[i].NM_PACIENTE,
//                         prescricao: rows[i].CD_PRE_MED,
//                         tipo_prestador: rows[i].NM_TIP_PRESTA,
//                         setor: rows[i].DS_UNID_INT,
//                         data_prescricao: moment(rows[i].DT_PRE_MED).format('DD/MM/YYYY'),
//                         hora_prescricao: moment(rows[i].HR_PRE_MED).format('hh:mm'),
//                         usuario: rows[i].NM_USUARIO,
//                         conselho: rows[i].DS_CODIGO_CONSELHO,
//                         quantidade_item: rows[i].QT_ITPRE_MED,
//                         item: rows[i].DS_PRODUTO,
//                         frequencia: rows[i].DS_TIP_FRE,
//                         evolucao: rows[i].DS_EVOLUCAO
//                     }
//                     report_body.push(row)
//                 }
//                 report.report_header = report_header
//                 report.report_body = report_body
//             }
			
//             res.json(report)
//         } 
//     } catch (error) {
//         console.log(error)
//     }
//     // 956375
// })


// router.post('/evolucaoDeNutricaoPorAtendimento', checkAuthenticated, async (req, res) => {
//     try {
//         const data = req.body
//         if (data) {
//             const atendimento = data.atendimento;
// 			const prestador = (new String(data.prestador)).toUpperCase();
//             const query = `SELECT paciente.nm_paciente, pre_med.cd_atendimento, paciente.nm_mae, paciente.dt_nascimento, atendime.dt_atendimento, atendime.cd_cid, convenio.nm_convenio, leito.ds_leito, pre_med.cd_pre_med, pre_med.ds_evolucao, tip_presta.nm_tip_presta, unid_int.ds_unid_int, pre_med.dt_pre_med, pre_med.hr_pre_med, pre_med.nm_usuario, prestador.ds_codigo_conselho, atendime.dt_alta FROM pre_med, prestador, unid_int, atendime, paciente, convenio, leito, tip_presta WHERE pre_med.cd_atendimento = '${atendimento}' AND prestador.nm_prestador LIKE '%${prestador}%' AND prestador.cd_prestador = pre_med.cd_prestador AND prestador.cd_tip_presta = '9' AND unid_int.cd_unid_int = pre_med.cd_unid_int AND atendime.cd_atendimento = pre_med.cd_atendimento AND paciente.cd_paciente =  atendime.cd_paciente AND convenio.cd_convenio = atendime.cd_convenio AND leito.cd_leito = atendime.cd_leito AND tip_presta.cd_tip_presta = prestador.cd_tip_presta ORDER BY cd_pre_med DESC`
            
//             const queryResult =  await oracle_functions.query(query);
// 			const parsedQuery = await JSON.parse(queryResult)
//             const rows = parsedQuery.rows

//             const report = {}
//             if (rows) {
//                 const report_header = {
//                     atendimento : rows[0].CD_ATENDIMENTO,
//                     paciente : rows[0].NM_PACIENTE,
//                     mae : rows[0].NM_MAE,
//                     nascimento : moment(rows[0].DT_NASCIMENTO).format('DD/MM/YYYY'),
//                     data_internacao : moment(rows[0].DT_ATENDIMENTO).format('DD/MM/YYYY'),
//                     data_alta : moment(rows[0].DT_ALTA).format('DD/MM/YYYY'),
//                     cid : rows[0].CD_CID,
//                     convenio : rows[0].NM_CONVENIO,
//                     leito : rows[0].DS_LEITO
//                 }
//                 const report_body = []
//                 for (let i = 0; i < rows.length; i++) {
//                     let row = {
//                         paciente: rows[i].NM_PACIENTE,
//                         prescricao: rows[i].CD_PRE_MED,
//                         tipo_prestador: rows[i].NM_TIP_PRESTA,
//                         setor: rows[i].DS_UNID_INT,
//                         data_prescricao: moment(rows[i].DT_PRE_MED).format('DD/MM/YYYY'),
//                         hora_prescricao: moment(rows[i].HR_PRE_MED).format('hh:mm'),
//                         usuario: rows[i].NM_USUARIO,
//                         conselho: rows[i].DS_CODIGO_CONSELHO,
//                         evolucao: rows[i].DS_EVOLUCAO
//                     }
//                     report_body.push(row)
//                 }
//                 report.report_header = report_header
//                 report.report_body = report_body
//             }
			
//             res.json(report)
//         } 
//     } catch (error) {
//         console.log(error)
//     }
//     // 956375
// })
// router.get('/:report', checkAuthenticated, async (req, res) => {
//     try {
//         const data = req.params.report
//         const user = await users_functions(req.session.passport.user, 'searchById');
//         let pageVariables = {}
//         const report = await reports_functions(data, 'searchById')
//         pageVariables.userName = user.name;
//         pageVariables.userAccess = user.access;
//         pageVariables.userImg = user.img
//         pageVariables.userId = user.id;
//         pageVariables.title = report.name
//         res.render('reports/index.ejs', pageVariables)
//     } catch (error) { console.log(error) }
// })


// router.post('/new', checkAuthenticated, async (req, res) => {
//     const data = req.body;
//     let msg
//     let status = 0
//     try {  
//         const section = await reports_functions(data.name, 'searchByName')
//         if(section.length > 0) { 
//             msg = 'Relatório já cadastrado'
//             status = 0
//         } else {
//             const newreport = await reports_functions(data, 'new');
//             if (newreport) {
//                 msg = 'Relatório cadastrado com sucesso'
//                 status = 1
//             }
//         } 
//         res.json({ msg, status })
//     } catch (error) { 
//         console.log(error) 
//     }
// })

// // edit 
// router.post('/edit', checkAuthenticated, async (req, res) => {
//     try {
//         const data = req.body
//         let msg
//         let status = 0
//         if (data.id !== null) {
//             const updateUser = req.session.id
//             data.updateUser = updateUser
//             const dbReturn = await reports_functions(data, 'update');
//             if (dbReturn) {
//                 msg = 'Cadastro alterado com sucesso'
//                 status = 1
//                 res.json({msg, status})
//             } else {
//                 msg = 'Erro ao alterar cadastro'
//                 res.json({msg, status})
//             }
//         } else {
//             msg = 'Relatório não encontrado'
//             res.json({msg, status})
//         }
//     } catch (error) {
//         console.log(error)
//     }
// })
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