const express = require('express');
const connectDB = require('./Config/db');
const userRouter = require('./Routers/userRouter');
const networkRouter = require('./Routers/NetworkRouter');
const shop1Router = require('./Routers/shop1Router');
const ProductSearch = require('./Routers/ProductSearch');
const branches = require('./Routers/branchesRouter')

const cors = require('cors')
const port = 8000;

const app = express();
app.use(express.json());
connectDB();
app.use(cors())
app.use('/branches', branches);
app.use('/ProductSearch', ProductSearch);

app.use('/shop11', shop1Router);

app.use('/Network', networkRouter);
app.use('/users', userRouter);

app.listen(port);
