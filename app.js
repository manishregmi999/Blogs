const express = require('express');
const morgan = require('morgan');
const mongoose = require('mongoose');
const blogRoutes = require('./routes/blogRoutes.js');

//express app
const app = express();

//connect to mongoDB
const dbURI = 'mongodb+srv://manishregmi007:Manishregmi987@cluster0.kb7sc6k.mongodb.net/DB1';
mongoose.connect(dbURI)
.then((result)=> app.listen(3000))
.catch((err)=> console.log(err));

//register view engine
app.set('view engine', 'ejs');
// app.set('views', 'myviews'); // add this code if views is in another folder called myviews or xyz then we have to write this code. But if its in same folder ejs will look at it by itself. 


//static files: files that contains images videos css etc. Since we cannot directly access them we use middleware of express.
app.use(express.static('public'));//this means we can use all the files inside the folder named public throgh browser using http req.
app.use(express.urlencoded({extended:true}));//if i want to access the form data i use this middleware.
// morgan : 3rd party middleware
//app.use(morgan('dev'));
app.use(morgan('tiny'));

// app.use((req, res, next)=>{
//     console.log("new req made");
//     console.log('Host name :', req.hostname);
//     console.log('path:', req.path);
//     console.log('method', req.method);
//     next();
// });

// app.use((req, res, next)=>{
//     console.log("In the next middleware!!");
//     next();
// });

// //mongoose and mongo sandbox routes
// app.get('/add-blog', (req, res) => {
//     const blog = new Blog ({
//         title : 'new blog 2',
//         snippet: 'about my new blog',
//         body: 'More about my new blog'
//     });

//     blog.save()
//     .then((result)=>{
//         res.send(result)
//     })
//     .catch((err) => {
//         console.log(err);
//     });
// });


// app.get('/all-blogs', (req, res) => {
//     Blog.find()
//     .then((result)=>{
//         res.send(result);
//     })
//     .catch((err)=>{
//         console.log(err);
//     });
// });

// app.get('/single-blog', (req, res) => {
//     Blog.findById('6b0f628f5413e86c0cf6e1ee')
//     .then((result)=>{
//         res.send(result);
//     })
//     .catch((err)=>{
//         console.log(err);
//     })
// })





// app.get('/', (req, res)=>{
//     const blogs = [
//     {title: 'Yoshi finds eggs', snippet: 'Lorem hhffg hhhff jjd hdh hdhdd'},
//     {title: 'Mario finds stars', snippet: 'Lorem hhffg hhhff jjd hdh hdhdd'},
//     {title: 'How to defeat browser', snippet: 'Lorem hhffg hhhff jjd hdh hdhdd'},
// ];
//     res.render('index', {title: 'Home', blogs: blogs});
// });

app.get('/', (req, res)=>{
    res.redirect('/blogs');
});

app.use((req, res, next)=>{
    console.log("In the 3rd middleware!!");
    next();
});

app.get('/about', (req, res)=>{
    res.render('about', {title: 'About'});
});

//redirects
// app.get('/about-us', (req, res)=>{
//     res.redirect('/about');
// });

//blog routes
app.use('/blogs', blogRoutes);//this means go to blogRoutes file and take that file content and use it here. in that file router.get becomes app.get and work like that here. You can use any variable. 

//404 page
app.use((req, res)=>{
    res.status(404).render('404', {title: '404'});
});








