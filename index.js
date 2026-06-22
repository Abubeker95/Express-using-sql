const express = require('express');
const app = express();
const cors= require('cors');
const bodyParser= require('body-parser')
const port = 3300;

const {connect}= require('./db.js')
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}));
app.use(cors());

connect().then((connection)=>{
  console.log('conected to the database');
  app.get('/students', async (req,res)=>{
        try {
          const result= await connection.query('SELECT * FROM Students');
          const safere= result.recordset.map(({password,...rest})=>rest)
          res.json(safere)
        } catch (error) {
          console.error(error)
        } 
})

}).catch((error)=>{
  console.log('connection failed');
  console.log(error)
})

app.listen(port, ()=>{
  console.log(`app listening on port ${port}`)
})