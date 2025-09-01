const cds = require('@sap/cds');
const cors = require('cors');

cds.on('bootstrap', (app) => {
  app.use(
    cors({
      origin: true, // echo request origin (localhost, 172.x.x.x, etc.)
      credentials: true,
      methods: ['GET','POST','PUT','PATCH','DELETE','OPTIONS'],
      allowedHeaders: ['Content-Type','Authorization','Accept','Origin','X-Requested-With']
    })
  );
});

module.exports = cds.server;
