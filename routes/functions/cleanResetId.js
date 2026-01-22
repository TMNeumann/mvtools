const users_functions = require('../../methodsMysql/users_functions');
async function cleanResetId(req, res) {
    try {
        const clean = await users_functions(req, 'removeResetId');
    } catch (error) { console.log(error) }    
}
module.exports = cleanResetId