require('dotenv').config();
const express = require('express')

const app = express()
const PORT = process.env.PORT || 8000 
const path=require('path');
const cookieparsher=require('cookie-parser')


const mongoose=require('mongoose');
const UserRoutes=require('./routes/user');
const blogRoutes=require('./routes/blog')
app.use(express.urlencoded({extended:false}))
const e = require('express');
const { connected } = require('process');
const { checkForAuthenticationCookie } = require('./middleware/authentication');
const Blog=require('./models/blog')

app.set('view engine','ejs')
app.set('views',path.resolve('./views'))
app.use(cookieparsher());
app.use(express.static(path.join(__dirname, 'public')))

app.use(checkForAuthenticationCookie('token'))
app.use('/user',UserRoutes);
app.use('/blog',blogRoutes)


mongoose.connect(process.env.MONGO_URL).then(e=>console.log('mongdb connected'))



app.get('/', async (req, res) => {
    const allBlogs=await Blog.find({});
    res.render('home',{
        user:req.user,
        blogs:allBlogs
    });

})


