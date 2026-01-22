const oracle_functions = require('../../methodsOra/dbFunctions');

class DocumentoClinicoService {
    
    // Busca código do paciente pelo atendimento
    async buscarCodigoPaciente(cdAtendimento) {
        try {
            const sql = `SELECT cd_paciente FROM atendime WHERE cd_atendimento = :cdAtendimento`;
            const binds = [cdAtendimento];
            
            const result = await oracle_functions.executeQuery(sql, binds);
            
            if (!result.success || !result.rows || result.rows.length === 0) {
                throw new Error(`Paciente não encontrado para o atendimento: ${cdAtendimento}`);
            }
            
            return result.rows[0].CD_PACIENTE;
            
        } catch (error) {
            console.error('Erro ao buscar código do paciente:', error);
            throw error;
        }
    }
    
    // Busca documentos abertos do paciente
    async buscarDocumentosAbertos(cdPaciente) {
        try {
            const sql = `
                SELECT cd_documento_clinico
                FROM pw_documento_clinico 
                WHERE cd_paciente = :cdPaciente 
                AND cd_tipo_documento NOT IN (32, 36, 60)
                AND tp_status = 'ABERTO'
            `;
            const binds = [cdPaciente];
            
            const result = await oracle_functions.executeQuery(sql, binds);
            
            if (!result.success) {
                throw new Error('Erro ao buscar documentos abertos');
            }
            
            return result.rows;
            
        } catch (error) {
            console.error('Erro ao buscar documentos abertos:', error);
            throw error;
        }
    }
    
    // Fecha um documento clínico específico
    async fecharDocumentoClinico(cdDocumentoClinico) {
        try {
            const sql = `
                UPDATE pw_documento_clinico 
                SET tp_status = 'FECHADO'
                WHERE cd_documento_clinico = :cdDocumentoClinico
            `;
            
            const binds = [
                cdDocumentoClinico
            ];
            
            const result = await oracle_functions.executeUpdate(sql, binds);
            
            if (!result.success) {
                throw new Error('Erro ao fechar documento clínico');
            }
            
            return {
                success: true,
                rowsAffected: result.rowsAffected,
                message: `Documento ${cdDocumentoClinico} fechado com sucesso`
            };
            
        } catch (error) {
            console.error('Erro ao fechar documento clínico:', error);
            throw error;
        }
    }
    
    // Fecha todos os documentos abertos de um paciente
    async fecharTodosDocumentosPaciente(cdPaciente, usuarioResponsavel) {
        try {
            const sql = `
                UPDATE pw_documento_clinico 
                SET tp_status = 'FECHADO'
                WHERE cd_paciente = :cdPaciente
                AND tp_status = 'ABERTO'
            `;
            
            const binds = [
                usuarioResponsavel,
                cdPaciente
            ];
            
            const result = await oracle_functions.executeUpdate(sql, binds);
            
            if (!result.success) {
                throw new Error('Erro ao fechar documentos do paciente');
            }
            
            return {
                success: true,
                rowsAffected: result.rowsAffected,
                message: `${result.rowsAffected} documento(s) fechado(s) com sucesso`
            };
            
        } catch (error) {
            console.error('Erro ao fechar documentos do paciente:', error);
            throw error;
        }
    }
        
}

module.exports = new DocumentoClinicoService();