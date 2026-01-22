const Service = require('node-windows').Service

const svc = new Service({
    name: "Servidor Sistema de Relatorios",
    description: "teste",
    script: "C:\\Dev\\login\\server.js"
});

svc.on('install', function() {
    svc.start();
})

svc.install()