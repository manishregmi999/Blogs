const Blog = require('../models/blog.js');

// blog_index, blog_details, blog_create_get, blog_create_post, blog_create_delete

const blog_index = (req, res) => {
    Blog.find().sort({createdAt:-1})
    .then((result)=>{
        res.render('blogs/index', {title: 'All Blogs', blogs : result})//here we donot write ./index because render looks automatically inside views so if a file is inside views we donot hve t put ./. But if views has another folder then we ave to put "foldernameinsideviews/filename"
    })
    .catch((err)=>{
        console.log(err);
    })
}

const blog_details = (req, res)=>{
    const id = req.params.id;
    // console.log(id);
    Blog.findById(id)
    .then((result)=>{
        res.render('blogs/details', {singleblog: result, title: 'Blog Details'})
    })
    .catch((err)=>{
        console.log(err);
    })
}

const blog_create_get = (req, res)=>{
    res.render('blogs/create', {title: 'Create a new blog'});
}

const blog_create_post = (req, res)=>{
    // console.log(req.body);
    const blog = new Blog (req.body)

    blog.save()
    .then((result)=>{
        res.redirect('/blogs');
    })
.catch((err)=>{
    console.log(err);
})
}

const blog_create_delete = (req, res)=>{
        const id = req.params.id;

        Blog.findByIdAndDelete(id)
        .then((result)=>{
            res.json({redirect: '/blogs'}); // .json is used to send the response in json format and ({resdirect:'/blogs/}) means this is the data we are sending in json format.
        })
        .catch(err=>{
            console.log(err);
        })

}

module.exports = {
    blog_index,
    blog_details,
    blog_create_get,
    blog_create_post,
    blog_create_delete

}













