import exp from 'express'
import {authenticate, register} from '../Services/authService.js'
import { ArticleModel } from '../models/articleModel.js';
export const userRoute =exp.Router()
//create or register user
userRoute.post('/users',async(req,res)=>{
    //get user obj from req
    let userObj  = req.body;
    //call register
    const newUserObj = await register({...userObj,role:"USER"});
    //response
    res.status(201).json({message:"user created",payload:newUserObj});
})

//read all articles
userRoute.get("/users",async(req,res)=>{
    let articles = await ArticleModel.find()
    res.status(200).json({message:"articles",payload:articles})
})

//add comment to the article
userRoute.put('/comment', async(req, res)=>{
  try{
    let {articleId, comment} = req.body
    let userId = req.user._id // From authenticated user
    
    // Find article and add comment
    let updatedArticle = await ArticleModel.findByIdAndUpdate(
      articleId,
      { $push: { commentst: { user: userId, comment: comment } } },
      { new: true }
    )
    
    // Check if article exists
    if(!updatedArticle){
      return res.status(404).json({message: "Article not found", payload: null})
    }
    
    res.status(200).json({message: "Comment added successfully", payload: updatedArticle})
  }catch(err){
    res.status(500).json({message: "Error adding comment", error: err.message})
  }
})