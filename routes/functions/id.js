const users_functions = require('../../methodsMysql/users_functions');
async function id (req, res) {
    try {
        const dbReturn = await users_functions(req, 'searchById');
        user = JSON.stringify(dbReturn);
        return user
    }
    catch (e) {
        console.log(e)
    }
}
module.exports = id