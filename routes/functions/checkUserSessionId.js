const users_functions = require('../../methodsMysql/users_functions');

async function checkUserSessionId (req, res, next) {  
    const sessionUser =  JSON.stringify(req.session.passport.user)
    try {
        const verifyAccess = await users_functions(sessionUser, 'verifyAccess');
        if( req.params.id != sessionUser && verifyAccess != 0) {
            res.redirect('/')
        }
        else {
            next()
        }
    } catch (error) {
        console.log(error)
    }
}

module.exports = checkUserSessionId