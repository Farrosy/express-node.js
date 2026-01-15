const mysql = require('mysql')

const db = mysql.createConnection({
  host: "localhost", 
  user: "root", 
  password: "", 
  database: "cakuniversity"
})

module.exports = db