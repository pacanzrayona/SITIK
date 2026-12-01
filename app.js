// load express
const express = require('express');
const compression = require('compression');

const app = express();

app.use(compression());
// load handlebars
const exphbs = require('express-handlebars');


// configure express to use handlebars as templating engine
app.engine(
  'hbs',
  exphbs.engine({
    extname: '.hbs',
    // use this layout by default - if you have different layout
    // for say home page - you can toggle this in your code
    defaultLayout: 'default',
    // set location of layouts
    layoutsDir: 'views/layouts',
    // set location of partials - header, footer, etc
    partialsDir: 'views/partials',
  })
);
// set the view engine to handlesbards
app.set('view engine', 'hbs');
// where to find all of the view
app.set('views',  'views');


// where to find static files - css, images, js
// this needs to be uncommented so that the css file can be found and used in the layout.hbs file
app.use(express.static('public', {
    maxAge: '1d'
}));

// home page or home route
app.get('/', (req, res) => {

  // set active for navigation
  state={home:true}
  // set specifics for <head>
  head={title: "Home - Week 1"}
  // pass object to to render in "index"
  res.render('index', {state, head});
  // send this to terminal where node app is running
  console.log('home')

});

// contact route
app.get('/contact', (req, res) => {
    state={contact : true}
    head={title:"Contact - Week 1"}
    res.render('contact', { state, head});
    console.log('contact')
  });
  app.get('/product', (req, res) => {
    state={product : true}
    head={title:"Product - Week 1"}
    res.render('product', { state, head});
    console.log('product')
  });
  app.get('/about', (req, res) => {
    state={about : true}
    head={title:"About - Week 1"}
    res.render('about', { state, head});
    console.log('about')
  });
    app.get('/atuclubssocieties', (req, res) => {
    state={about : true}
    head={title:"ATU Clubs & Societies - Week 1"}
    res.render('atuclubssocieties', { state, head});
    console.log('atuclubssocieties')
  });
  app.get('/bootstrap', (req, res) => {
    state={bootstrap : true}
    head={title:"Bootstrap - Week 1"}
    res.render('bootstrap', { state, head});
    console.log('bootstrap')
  });
      // values submitted
app.get('/valuessubmitted', (req, res) => {
    state={valuessubmited : true}
    console.table(req.query);
    //console.log(json.stringify(req.query));
    head={title:"form values"} ;
    res.render('valuessubmitted', { state, head, data: req.query });
    console.log('valuessubmitted')
  });




// Start the server
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});