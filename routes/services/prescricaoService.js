const oracle_functions = require('../../methodsOra/dbFunctions');

class PrescricaoService {
    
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
    
    // Busca presc abertos do paciente
    async buscarPrecricoesAbertas(cdPaciente) {
        try {
            const sql = `
                SELECT pre_med.cd_pre_med, pre_med.cd_atendimento, pre_med.sn_fechado, pre_med.fl_impresso
                FROM pre_med, atendime
                WHERE pre_med.fl_impresso = 'N'
                AND pre_med.cd_atendimento = atendime.cd_atendimento       
                AND atendime.cd_paciente = :cdPaciente 
            `;
            const binds = [cdPaciente];
            
            const result = await oracle_functions.executeQuery(sql, binds);
            
            if (!result.success) {
                throw new Error('Erro ao buscar prescricoes abertos');
            }
            
            return result.rows;
            
        } catch (error) {
            console.error('Erro ao buscar prescricoes abertos:', error);
            throw error;
        }
    }
    
    // Fecha um documento clínico específico
    async fecharPrescricao(cdPreMed) {
        try {
            const sql = `
                UPDATE pre_med 
                SET fl_impresso = 'S'
                WHERE cd_pre_med = :cdPreMed
            `;
            
            const binds = [
                cdPreMed
            ];
            
            const result = await oracle_functions.executeUpdate(sql, binds);
            
            if (!result.success) {
                throw new Error('Erro ao fechar prescricao');
            }
            
            return {
                success: true,
                rowsAffected: result.rowsAffected,
                message: `prescricao ${cdPreMed} fechada com sucesso`
            };
            
        } catch (error) {
            console.error('Erro ao fechar prescricao:', error);
            throw error;
        }
    }
    
}

module.exports = new PrescricaoService();