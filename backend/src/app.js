const express = require('express')
const app = express()
const todoRoutes = require('./routes/todo.routes')

const cors = require('cors')

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());
app.use(express.urlencoded({extended: true}));



app.use("/todos",todoRoutes)

module.exports = app