const express = require('express');
const router = express.Router();
const checkAuthenticated = require('./functions/checkAuthenticated');
const checkAuthority = require('./functions/checkAuthority');
const prescricaoService = require('./services/prescricaoService');


// Rota para fechar  
router.post('/fechar-por-atendimento', checkAuthenticated, checkAuthority(1), async (req, res) => {
    try { // atendimento real para teste = 1311210
        let resultado
        let message
        let success = false
        let errorList = []
        const cdAtendimento  = req.body.fechaPrescAtendimento;
        
        if (cdAtendimento.length === 0) {
            return res.json({
                success,
                message: 'Código do Atendimento é obrigatório'
            });
        }
        const cdPaciente = await prescricaoService.buscarCodigoPaciente(cdAtendimento)

        const codPrescricaoAberta = await prescricaoService.buscarPrecricoesAbertas(cdPaciente)
        if (codPrescricaoAberta && codPrescricaoAberta.length === 0) {
            return res.json({
                success,
                message: 'Sem prescrição aberta para o paciente'
            });
        }
        
        for (let i = 0; i < codPrescricaoAberta.length; i++) {
            resultado = await prescricaoService.fecharPrescricao( codPrescricaoAberta[i].CD_PRE_MED, );
            if (resultado.success) {
                success = true
                message = resultado.message
            } else {
                errorList.push(resultado.error)
            }
        }        
        
        return res.json({ success, message, errorList });
        
    } catch (error) {
        console.error('Erro ao fechar prescrição:', error);
        return res.status(500).json({
            success: false,
            message: 'Erro interno no servidor'
        });
    }
});

// Rota para fechar por 
router.post('/fechar-por-paciente', checkAuthenticated, checkAuthority(0), async (req, res) => {
    try { // atendimento real para teste = 1311210
        let resultado
        let message
        let success = false
        let errorList = []
        const cdPaciente = req.body.fechaPrescPaciente;

        const codPrescricaoAberta = await prescricaoService.buscarPrecricoesAbertas(cdPaciente)
        if (codPrescricaoAberta && codPrescricaoAberta.length === 0) {
            return res.json({
                success,
                message: 'Sem prescrição aberta para o paciente'
            });
        }
        
        for (let i = 0; i < codPrescricaoAberta.length; i++) {
            resultado = await prescricaoService.fecharPrescricao( codPrescricaoAberta[i].CD_PRE_MED, );
            if (resultado.success) {
                success = true
                message = resultado.message
            } else {
                errorList.push(resultado.error)
            }
        }        
        
        return res.json({ success, message, errorList });
        
    } catch (error) {
        console.error('Erro ao fechar documento:', error);
        return res.status(500).json({
            success: false,
            message: 'Erro interno no servidor'
        });
    }
});

module.exports = router;