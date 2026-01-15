const express = require('express')
const app = express()
const port = 3001
const bodyParser = require('body-parser')
const db = require('./connection')
const response = require('./response')

// routes/url/endpoint utama method GET
app.use(bodyParser.json())

app.get("/", (req, res) => { 
  response(200,  "api v1 ready to go", "SUCCESS", res)
}) 

app.get("/mahasiswa", (req, res) => { 
  const sql = "SELECT * FROM mahasiswa"
  db.query(sql, (err, fields) => {
    if (err) throw err
    response(200, fields, "SUCCESS", res)
  })
}) 

app.get("/mahasiswa/:nim", (req, res) => { 
  const nim = req.params.nim;
  const sql = `SELECT * FROM mahasiswa WHERE nim  = ${nim}`
  db.query(sql, (err, fields) => {
    if (err) throw err 
    response(200, fields, "success", res)
  })
}) 

app.post("/mahasiswa/", (req, res) => {
  const { nim, nama, kelas, alamat } = req.body

  const sql = `INSERT INTO mahasiswa (nim, nama, kelas, alamat) VALUES (${nim}, '${nama}', '${kelas}', '${alamat}')`
  db.query(sql, (err, fields) => {
    if (err) response(500, "invalid", "error", res)
    if (fields?.affectedRows) {
      const data = {
        isSuccess: fields.affectedRows,
        id: fields.insertId
      }
      response(200, data, "add data success", res)
    }
  })
})

app.put("/mahasiswa/", (req, res) => {
  const {nim, nama, kelas, alamat} = req.body 
  const sql = `UPDATE mahasiswa SET nama = '${nama}', kelas = '${kelas}', alamat = '${alamat}' WHERE nim = ${nim}` 

  db.query(sql, (err, fields) => {
    if(err) response(500, "invalid", "error", res)
    if(fields?.affectedRows) {
      const data = {
        isSuccess: fields.affectedRows,
        message: fields.message,
      }
      response(200, data, "update data success", res)
    } else {
      response(404, "nim invalid", "error", res)
    }
  })

})

app.delete("/mahasiswa/", (req, res) => {
  const { nim } = req.body
  const sql = `DELETE FROM mahasiswa WHERE nim = ${nim}` 
  db.query(sql, (err, fields) => {
    if (err) response(500, "nim invalid", "error", res)
    if(fields?.affectedRows) {
      const data = {
          isDeleted: fields.affectedRows,
        }
      response(200, data, "delete success", res)
    } else {
      response(200, "invalid nim", "error", res)
    }
  })
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
