require('dotenv').config()  

process.env.UV_THREADPOOL_SIZE = 20;
process.stdin.setEncoding('utf8');
process.stdout.setEncoding('utf8');
const port = process.env.PORT || 9009

// requirements
const express = require('express');
const flash = require('express-flash');
const session = require('express-session');
const passport = require('passport');
const { v4: uuidv4 } = require('uuid')
const fs = require('fs');
const path = require('path');

const app = express();

// functions
const initializePassport = require('./auth');
const username = require('./routes/functions/username.js');
const id = require('./routes/functions/id');
const checkAuthenticated = require('./routes/functions/checkAuthenticated.js');
const users_functions = require('./methodsMysql/users_functions.js')
const cleanResetId = require('./routes/functions/cleanResetId.js')
const checkAuthority = require('./routes/functions/checkAuthority.js');

// start passport
initializePassport( passport, username, id );

// register view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static('public'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: false }));
app.use(flash());
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    rolling: true, // IMPORTANTE: Renova o cookie a cada resposta
    cookie: { maxAge: 8 * 60 * 60 * 1000 }
}));
// Middleware para registrar última atividade
app.use((req, res, next) => {
    if (req.session) {
        req.session.lastActivity = Date.now();
    }
    next();
});
app.use(passport.initialize());
app.use(passport.session());

// routes
const login = require('./routes/login')
const home = require('./routes/home')
const users = require('./routes/users');
const documento = require('./routes/documento.js')
const prescricao = require('./routes/prescricao.js')

// index
app.get('/',  checkAuthenticated, async (req, res) => {
    try {
        const user = await users_functions(req.session.passport.user, 'searchById')
        cleanResetId(user.id);
        let pageVariables = {}
        pageVariables.userName = user.name;
        pageVariables.username = user.username;
        pageVariables.userAccess = user.access;
        pageVariables.userImg = user.img
        pageVariables.userId = user.id;
        pageVariables.title = 'MVTools';
        res.render('home.ejs', pageVariables)
    } catch (error) { 
        console.log(error) 
        res.status(500).render('error', { error: 'Erro interno do servidor' })
    }
})

// Demais rotas
app.use('/login', login);
app.use('/home', home);
app.use('/usuarios', users);
app.use('/documento', documento)
app.use('/prescricao', prescricao)

// destroy session
app.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

// 404
app.use((req, res) => {
    let pageVariables = {
        title: 'Erro 404 :(',        
        username: 'anonymous',
        userAccess: '3',
        userId: '',
        userImg: ''
    };
    res.status(404).render('404.ejs', pageVariables);
});

// inicialização do servidor
app.listen(port, async () => { 
    console.log(`Servidor rodando na porta ${port}`);
    
});

module.exports = { app };