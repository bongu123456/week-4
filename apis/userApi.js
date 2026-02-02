import exp from 'express'
import {UserModel} from '../Models/userModel.js'
import {hash,compare} from 'bcryptjs'
import jwt from 'jsonwebtoken'
//USER API router
export const userApi=exp.Router()

//read user
userApi.get('/users',async(req,res)=>{
    //read users from DB
    let userObj=await UserModel.find({},{"username":1, _id:0})
    //send res
    res.status(200).json({message:"users",payload:userObj})
})

userApi.get('/users/:id',async(req,res)=>{
    let objId=req.params.id
    let userObj=await UserModel.findById(objId)
    res.status(200).json({message:"user",payload: userObj})
})


//cretae User
userApi.post('/users',async(req,res,next)=>{
    try
    {
    //get newuser from req
    let newUser=req.body;
    //check newUser before processing
    //console.log(newUser)

    //hash the password
        let hashedPassword=await hash(newUser.password,12)
    //replace the ps with hashed ps 
    newUser.password=hashedPassword

    //create new user doucument
    let newUserDoc=new UserModel(newUser)
    //console.log(newUserDoc)

    //save in db
    await newUserDoc.save()
    res.status(201).json({message:"User Created"})
    }
    catch(err)
    {
        next(err)
    }
})

userApi.post('/auth',async(req,res)=>{
    //get user crd obj
    let userCred=req.body
    //check for username
    let userOfDB=await UserModel.findOne({username:userCred.username})
    //if user not found
    if((userOfDB===null))
    {
        return res.status(404).json({message:"Invalid User"})
    }
    //compares password
    let status= await compare(userCred.password,userOfDB.password)
    //if password not matched
    if(status===false){
       return res.status(401).json({message:"invalid Password"})
    }
    //create signed token
    let signedToken=jwt.sign({username:userCred.username},
        'abcdef',
        {expiresIn:'1m'})
        //send token as res
        res.status(200).json({message:"login sucess",token:signedToken})
        //save the token
        res.cookie("token",signedToken,{
            httpOnly:true,
            secure:false,
            sameSite:"lax"
        }
        )
        res.status(200).json({message:"login sucess"})

})
//update User
userApi.put('/users/:id',async(req,res)=>{
    //get obj id from prams
    let objId=req.params.id;
    //get modified use rfrom req
    let modifiedUser=req.body 
    //make update
    let latestUser = await UserModel.findByIdAndUpdate(objId,{$set:{...modifiedUser}},{new:true,runValidators:true})
    //send res
    res.status(200).json({message:"user modified",payload:latestUser})
})
//Delete User
userApi.delete('/users/:id',async(req,res)=>{
   //get ObjectId from url params
   let objId=req.params.id;
   //delete user by Id
   let deleteUser=await UserModel.findByIdAndDelete(objId)
   res.status(200).json({message:"User deleted",payload:deleteUser})
})

userApi.get('/test',(req,res)=>{
    res.json({message:"test route"})

})