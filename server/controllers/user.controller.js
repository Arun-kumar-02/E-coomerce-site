import sendMail from "../config/sendMail"
import userModel from "../models/user.model"
import bcryptjs from "bcryptjs"
import verifyEmailTemplate from "../utils/verifyEmailTemplates"

export async function registerUserController(request, response){
    try{
        const {name, email, password} = request.body

        if(!name || !email || !password){
            return response.status(400).json({
                message : "provide name, email, password",
                error : true,
                success : false
            })
        }

        const user = await userModel.findOne({email})

        if(user)
        {
            return response.status(400).json({
                message : "already email is register",
                error : true,
                success : false
            })
        }

        const salt = bcryptjs.genSalt(10)
        const hashPassword = await bcryptjs.hash(password, salt)

        const payload = {
            name,
            email,
            password : hashPassword
        }

        const newUser = new userModel(payload)
        const save = await newUser.save()

        const verifyEmailUrl = `${process.env.FRONTEND_URL  }/verify-email?code=${save?._id}`

        const verifyEmail = await sendMail({
            sendTo : email,
            subject : "Verify email from blinkit",
            html : verifyEmailTemplate({
                name,
                url : verifyEmailUrl

            })
        })

        return response.json({
            message : "user register successfully",
            error : false,
            success : true,
            data : save
        })

    }   
    catch(error)
    {
        return response.status(500).json({
            message :   error.message || error,
            error : true,
            success : false
        })
    }
}