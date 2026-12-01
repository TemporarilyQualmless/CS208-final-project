var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Downtown Donuts' });
});

/* GET menu page. */
router.get('/menu', function(req, res, next) {
  res.render('menu', { title: 'Menu' });
});

/* GET about page. */
router.get('/about', function(req, res, next) {
  res.render('about', { title: 'About Us' });
});

/* GET comments page */
router.get('/comments', function(req, res, next) {
  req.db.query('SELECT * FROM comments ORDER BY id DESC LIMIT 10;', function(err, results) {
    if (err) {
      console.error('Error fetching comments:', err);
      return res.status(500).render('comments', {
        title: 'Customer Comments',
        comments: [],
        errorMessage: 'Unable to load comments.'
      });
    }

    res.render('comments', {
      title: 'Customer Comments',
      comments: results,
      errorMessage: ''
    });
  });
});

module.exports = router;