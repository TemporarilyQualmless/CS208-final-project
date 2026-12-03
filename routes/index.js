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
   
  let page = parseInt(req.query.page);

  if (isNaN(page) || page < 1) {
      page = 1;
  }
  const skip = (page - 1) * 10;  

  req.db.query('SELECT COUNT(*) AS total FROM comments;', function(err, countResults) {
    if (err) {
      return res.status(500).send('Unable to load comments');
    }
    
    const totalComments = countResults[0].total;
    const hasNext = page * 10 < totalComments;

    req.db.query('SELECT * FROM comments ORDER BY id DESC LIMIT 10 OFFSET ?;', [skip],
      function(err, results) {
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
        errorMessage: '',
        page: page,
        hasNext: hasNext
      });
    });
  });
});

/* POST a comment */
router.post('/comments', function(req, res, next) {
  if(!req.body){
    return res.status(400).send('Provide a name and message.')
  }

  const name = req.body.name.replace(/[<>]/g, '').trim();
  const message = req.body.message.replace(/[<>]/g, '').trim();

  if(name.length === 0 || message.length === 0) {
    return res.status(400).send('Name or comment cannot be empty.');
  }

  if(name.length > 30 || message.length > 400) {
    return res.status(400).send('Name or comment exceeds the character limit.')
  }


  req.db.query('INSERT INTO comments (name, message) VALUES (?,?);', 
    [name,message], function(err) {
      if (err) {
        return res.status(500).send('Unable to post comment.');
      }
      
      res.redirect('/comments');
    });
});

module.exports = router;