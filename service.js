const Service = require('node-windows').Service;

// Create a new service object
const svc = new Service({
  name:'Sistema MVTools',
  description: 'sistema de ferramentas para complementar o MV',
  script: 'C:\\apps\\mvtools\\server.js'
});

// Listen for the "install" event, which indicates the
// process is available as a service.
svc.on('install',function(){
  svc.start();
});

svc.install();

//  npm install node-windows@1.0.0-beta.6