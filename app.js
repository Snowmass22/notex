const express=require('express');
const mongoose=require('mongoose');
const path=require('path');
const userModel=require('./models/user');
const postModel=require('./models/post');
const cookieParser=require('cookie-parser');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const user = require('./models/user');


const app=express();


mongoose.connect("mongodb://127.0.0.1:27017/miniproject");

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.set('view engine','ejs');
app.use(express.static(path.join(__dirname,'public')));
app.use(cookieParser());


app.get('/',(req,res)=>{
    res.render('index');
})
app.post('/create',async (req,res)=>{
    let {username,name,age,email,password}=req.body;
    let existing_user=await userModel.findOne({email:email});
    if(existing_user){
        return res.send("user already exists");
    }

        bcrypt.genSalt(10,async(error,salt)=>{
            bcrypt.hash(password,salt,async(error,hash)=>{
                let user=await userModel.create({
                    username,
                    name,
                    age,
                    email,
                    password:hash
                });
                let token=jwt.sign({email:email,userid:user._id}, process.env.JWT_SECRET || "secretkey");
                res.cookie('token',token);

                res.redirect('/profile');
            })
        });

})

//login
app.get('/login',(req,res)=>{
    res.render('login');
})
app.post('/login',async (req,res)=>{
   
    let user=await userModel.findOne({email:req.body.email});
    if(!user){
        return res.send("something went wrong(please enter valid emailid");
    }
     bcrypt.compare(req.body.password,user.password,(err,result)=>{
        if(result){
            let token=jwt.sign({email:user.email,userid:user._id}, process.env.JWT_SECRET || "secretkey");
            res.cookie('token',token);
            res.redirect('/profile');
            console.log(req.body);
        }
        else{
            res.send("invalid password");
        }
})
});
//logout
app.get('/logout',(req,res)=>{
    res.cookie('token','');
    res.redirect('/');
})


//middleware to check logged in
function isloggedin(req,res,next){
    if(req.cookies.token===""){
        
         return res.redirect('/login');}
          
    else{
        let data=jwt.verify(req.cookies.token, process.env.JWT_SECRET || "secretkey");
        req.user=data;
         next();
        
    }
   
}


app.get('/profile',isloggedin,async(req,res)=>{
    let user= await userModel.findOne({email:req.user.email}).populate('post');
    
    console.log(user);
    res.render('profile',{user});
})

app.post('/post',isloggedin,async(req,res)=>{
    let user=await userModel.findOne({email:req.user.email});
   let post= await postModel.create({
        user:user._id,
        content:req.body.content,
    })
    user.post.push(post._id);
    await user.save();
     
    res.redirect('/profile');
})

app.get('/deletepost/:id',isloggedin,async(req,res)=>{
    let postid=req.params.id;
    await postModel.findOneAndDelete({_id:postid});
    res.redirect('/profile');
})

app.get("/likepost/:id",isloggedin,async(req,res)=>{
    let post= await postModel.findOne({_id:req.params.id}).populate("user");
    if(post.likes.indexOf(req.user.userid)===-1){
        post.likes.push(req.user.userid);
    
    }
    else{
        post.likes.splice(post.likes.indexOf(req.user.userid),1);
    }
  
    await post.save();
    res.redirect('/profile');
})

app.get('/editpost/:id',isloggedin,async(req,res)=>{
    let user= await userModel.findOne({email:req.user.email});
    let post= await postModel.findOne({_id:req.params.id});
    res.render('editpost',{user,post});

})
app.post('/editpost/:id',isloggedin,async(req,res)=>{
    let postid=req.params.id;
    await postModel.findOneAndUpdate({_id:postid},{content:req.body.content});
    res.redirect('/profile');
})





app.listen(process.env.PORT || 3000, () => {
    console.log('Server is running');
})