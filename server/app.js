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
const express = require('express');
const connectDB = require('./config/db');
const userRouter = require('./Routers/userRouter');
// const shoppingCartRouter = require('./Routers/shoppingCartRouter');
const networkRouter = require('./Routers/NetworkRouter');
// const shopRouter = require('./Routers/shopRouter');
const shop1Router = require('./Routers/shop1Router');
// const shop2Router = require('./Routers/shop2Router');
const ProductSearch = require('./Routers/ProductSearch');
// const track = require('./Routers/trackRouter');
const a = require('./Routers/AlgoritemRouter');
const branches = require('./Routers/branchesRouter')
// const scraper = require('./scraper');
const cors = require('cors')
const port = 8000;

const app = express();
//console.log(88)
//to get JSON in the request body
app.use(express.json());
connectDB();
app.use(cors())
app.use('/branches', branches);
// app.use('/track', track);
app.use('/ProductSearch', ProductSearch);
// app.use('/shoppingCart', shoppingCartRouter);
// app.use('/shop2', shop2Router);
app.use('/shop11', shop1Router);
// app.use('/shop13', shop1Router);
// app.use('/shop', shopRouter);
app.use('/Network', networkRouter);
app.use('/users', userRouter);

app.listen(port);



// app.get('/', (req, res) => {
//   res.json(arr)
// })
// app.get('/:id', (req, res) => {
//   const user=arr.find(x=>x.id == req.id)
//   res.json(arr)
// })

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })