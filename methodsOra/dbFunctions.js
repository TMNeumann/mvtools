const oracledb = require('oracledb');

try {
    oracledb.initOracleClient({libDir: 'C:\\oracle\\instantclient'});
} catch (err) {
    console.error('Erro ao inicializar cliente Oracle:', err);
    process.exit(1);
}

oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;
oracledb.autoCommit = false; // IMPORTANTE: controle manual de transações

const dbConnection = require('../modelsOra/db');
const dbConnectionData = dbConnection.data;

const user = dbConnectionData.user;
const password = dbConnectionData.password;
const path = dbConnectionData.path;

async function getConnection() {
    try {
        return await oracledb.getConnection({
            user: user,
            password: password,
            connectString: path
        });
    } catch (error) {
        console.error('Erro ao obter conexão Oracle:', error);
        throw error;
    }
}

// Função segura para SELECT (para queries que não modificam dados)
async function executeQuery(sql, binds = [], options = {}) {
    let connection;
    
    try {
        connection = await getConnection();
        
        const defaultOptions = {
            outFormat: oracledb.OUT_FORMAT_OBJECT,
            autoCommit: false // Não commit automático
        };
        
        const mergedOptions = {...defaultOptions, ...options};
        
        console.log('Executando query:', sql.substring(0, 100) + '...');
        console.log('Binds:', binds);
        
        const result = await connection.execute(sql, binds, mergedOptions);
        
        return {
            success: true,
            rows: result.rows,
            metaData: result.metaData,
            rowsAffected: result.rowsAffected
        };
        
    } catch (error) {
        console.error('Erro na execução da query:', error);
        return {
            success: false,
            error: error.message
        };
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (closeError) {
                console.error('Erro ao fechar conexão:', closeError);
            }
        }
    }
}

// Função segura para INSERT/UPDATE/DELETE com transação
async function executeUpdate(sql, binds = []) {
    let connection;
    
    try {
        connection = await getConnection();
                
        const result = await connection.execute(sql, binds, { autoCommit: false });
        
        // Verificar se tudo está ok antes de commitar
        await connection.commit();
        
        console.log('Update realizado com sucesso. Linhas afetadas:', result.rowsAffected);
        
        return {
            success: true,
            rowsAffected: result.rowsAffected,
            lastRowid: result.lastRowid
        };
        
    } catch (error) {
        console.error('Erro no update:', error);
        
        if (connection) {
            try {
                await connection.rollback();
                console.log('Rollback realizado devido a erro');
            } catch (rollbackError) {
                console.error('Erro no rollback:', rollbackError);
            }
        }
        
        return {
            success: false,
            error: error.message
        };
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (closeError) {
                console.error('Erro ao fechar conexão:', closeError);
            }
        }
    }
}

// Função para executar múltiplas operações em uma transação
async function executeTransaction(operations) {
    let connection;
    
    try {
        connection = await getConnection();
        
        const results = [];
        
        for (const operation of operations) {
            const { sql, binds } = operation;
            console.log('Executando operação na transação:', sql.substring(0, 100) + '...');
            
            const result = await connection.execute(sql, binds, { autoCommit: false });
            results.push(result);
        }
        
        // Commit apenas se todas as operações forem bem sucedidas
        await connection.commit();
        
        return {
            success: true,
            results: results
        };
        
    } catch (error) {
        console.error('Erro na transação:', error);
        
        if (connection) {
            try {
                await connection.rollback();
                console.log('Rollback da transação realizado');
            } catch (rollbackError) {
                console.error('Erro no rollback:', rollbackError);
            }
        }
        
        return {
            success: false,
            error: error.message
        };
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (closeError) {
                console.error('Erro ao fechar conexão:', closeError);
            }
        }
    }
}

module.exports = {
    executeQuery,
    executeUpdate,
    executeTransaction
};