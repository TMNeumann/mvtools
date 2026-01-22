const express = require('express');
const router = express.Router();
const checkAuthenticated = require('./functions/checkAuthenticated');
const checkAuthority = require('./functions/checkAuthority');
const documentoClinicoService = require('./services/documentoClinicoService');

// Rota para fechar documento específico
router.post('/fechar-por-atendimento', checkAuthenticated, checkAuthority(1), async (req, res) => {
    try { // atendimento real para teste = 1311210
        let resultado
        let message
        let success = false
        let errorList = []
        const cdAtendimento  = req.body.fechaDocAtendimento;
        
        if (cdAtendimento.length === 0) {
            return res.json({
                success,
                message: 'Código do Atendimento é obrigatório'
            });
        }
        const cdPaciente = await documentoClinicoService.buscarCodigoPaciente(cdAtendimento)

        const codDocumentoAberto = await documentoClinicoService.buscarDocumentosAbertos(cdPaciente)
        if (codDocumentoAberto && codDocumentoAberto.length === 0) {
            return res.json({
                success,
                message: 'Sem documentos abertos para o paciente'
            });
        }
        
        for (let i = 0; i < codDocumentoAberto.length; i++) {
            resultado = await documentoClinicoService.fecharDocumentoClinico( codDocumentoAberto[i].CD_DOCUMENTO_CLINICO, );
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

// Rota para fechar por 
router.post('/fechar-por-paciente', checkAuthenticated, checkAuthority(0), async (req, res) => {
    try { // atendimento real para teste = 1311210
        let resultado
        let message
        let success = false
        let errorList = []
        const cdPaciente = req.body.fechaDocPaciente;

        const codDocumentoAberto = await documentoClinicoService.buscarDocumentosAbertos(cdPaciente)
        if (codDocumentoAberto && codDocumentoAberto.length === 0) {
            return res.json({
                success,
                message: 'Sem documentos abertos para o paciente'
            });
        }
        
        for (let i = 0; i < codDocumentoAberto.length; i++) {
            resultado = await documentoClinicoService.fecharDocumentoClinico( codDocumentoAberto[i].CD_DOCUMENTO_CLINICO, );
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