const users_functions = require('../../methodsMysql/users_functions');
async function email (req, res) {
    try {
        const dbReturn = await users_functions(req, 'searchByEmail');        
        user = JSON.stringify(dbReturn);
        return user
    }
    catch (e) {
        console.log(e)
    }
}
module.exports = email