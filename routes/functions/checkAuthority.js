const users_functions = require('../../methodsMysql/users_functions')
function checkAuthority (userAccess) {
    try {
        return async (req, res, next) => {
            const user = req.session.passport.user
            const verifyAccess = await users_functions(user, 'verifyAccess');
            if(verifyAccess <= userAccess) {
                return next()
            }
            else{
                return res.redirect('/home/')
            }      
        } 
    } catch (error) { console.log(error) }
}
module.exports = checkAuthority