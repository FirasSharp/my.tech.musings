const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');

const indexRouter = require('./routes/index');

const app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'app/dist')));

const router = express.Router();
/* Entry point, renders HTML page Router */
router.get("/", function (req, res, next) {
  res.sendFile("index.html");
});


app.use('/api', indexRouter);

module.exports = app;
