const sql = require('mssql');
require('dotenv').config();
const config = {
  server: process.env.DB_SERVER,
  port:Number( process.env.DB_PORT),
  database: process.env.DB_DATABASE,
  user:process.env.DB_USER, 
  password: process.env.DB_PASSWORD,
  options: {
    trustedConnection: true,
    trustServerCertificate: true,
    encrypt: false,
  },
};

module.exports= {
  connect: ()=> sql.connect(config),
  sql,
};