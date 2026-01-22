const users_functions = require('../../methodsMysql/users_functions');
async function username (req, res) {
    try {
        const dbReturn = await users_functions(req, 'searchByUsername');        
        user = JSON.stringify(dbReturn);
        return user
    }
    catch (e) {
        console.log(e)
    }
}
module.exports = username