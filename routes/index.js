var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.get('/asdasd', function (req, res, next) {
  res.json({
   asd: "asd"
  })
})

module.exports = router;
