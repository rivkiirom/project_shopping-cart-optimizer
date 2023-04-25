// const http = require('http');

// const hostname = '127.0.0.1';
// const port = 3000; 

// const server = http.createServer((req, res) => {
//   res.statusCode = 200;
//   res.setHeader('Content-Type', 'text/plain');
//   res.end('Hello World');
// });

// server.listen(port, hostname, () => {
//   console.log(`Server running at http://${hostname}:${port}/`);
// });
// console.log("hello");



// const mysql = require('mysql');

// connection.connect(function(err) {
//   if (err) {
//     console.error('Error connecting to database: ' + err.stack);
//     return;
//   }

//   console.log('Connected to database with ID ' + connection.threadId);
// });

const arr = [{"id":1,"AA":11}, {"id":2,"BB":22}];
const express = require('express')
const app = express()
const port = 8000

app.get('/', (req, res) => {
  res.json(arr)
})
app.get('/:id', (req, res) => {
  const user=arr.find(x=>x.id == req.id)
  res.json(arr)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})