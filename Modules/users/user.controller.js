import userModel from "../../Database/Models/user.model.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const signup = async(req, res) => {
   let email = req.body.email;
   let isfounded = await userModel.findOne({email : email})

   if(isfounded)
     return res.status(409).json({message:"Email already exists"});
   else
    {
        let password = req.body.password;
        password = bcrypt.hashSync(password,10);
        req.body.password = password;
        let newUser = await userModel.insertMany(req.body);
        res.status(201).json({message:"User created successfully", data: newUser })

    } 

}



const login = async(req, res) => {
   let email = req.body.email;
   let isfounded = await userModel.findOne({email : email})

   if(isfounded)
    {
        let password = req.body.password;
        let samePassword = bcrypt.compareSync(password,isfounded.password);
        if(samePassword)
        {   
            let token = jwt.sign({_id: isfounded.id,name: isfounded.name }, "labfour")
            res.status(200).json({message: "Hello in our app", data: isfounded, token: token})
        }
        else
        {
           res.status(401).json({message:"invalid email or password"})
        }
    }
    
   else
    {
        return res.status(404).json({message:"User not found. sign up"});
    } 

}

export { signup  , login}