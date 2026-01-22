const LocalStrategy = require('passport-local').Strategy
const bcrypt = require('bcryptjs')
const passwordHash = require('password-hash')

function initialize(passport, getUserByUserName, getUserById) {
    const authenticateUser = async (username, password, done) => {
        try {
            // Verifique se getUserByUserName está retornando o usuário corretamente
            const user = await getUserByUserName(username);
            
            // Se for uma string JSON, parseie
            const userObj = typeof user === 'string' ? JSON.parse(user) : user;
            
            if (!userObj) {
                return done(null, false, { message: 'usuário não encontrado' })
            }
            
            if(userObj.active == false) { 
                return done(null, false, { message: 'usuário inativo' })
            } 
            
            // Verifique se a senha existe
            if (!userObj.password) {
                console.error('Senha não encontrada no objeto usuário');
                return done(null, false, { message: 'erro na autenticação' })
            }
            
            // Verifique as senhas
            if (bcrypt.compareSync(password, userObj.password)) {
                return done(null, userObj)
            } else if (passwordHash.verify(password, userObj.password)) {
                return done(null, userObj)
            } else {
                console.log('Senha fornecida:', password.substring(0, 3) + '...');
                console.log('Senha no banco:', userObj.password.substring(0, 10) + '...');
                return done(null, false, { message: 'senha incorreta' })
            }
        }
        catch (error) {
            console.error('Erro na autenticação:', error)
            return done(error, false)
        }
    } 
    
    passport.use(
        new LocalStrategy({ 
            usernameField: 'username',
            passwordField: 'password'    
        }, authenticateUser)
    )
    
    passport.serializeUser((user, done) => {
        done(null, user.id) 
    })
    
    passport.deserializeUser(async (id, done) => {
        try {
            const user = await getUserById(id);
            done(null, user)
        }
        catch (error) {
            console.error('Erro no deserialize:', error);
            done(error, null)
        }
    })
}

module.exports = initialize