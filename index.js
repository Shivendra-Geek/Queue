import express from "express";
import  Logger from "logger";
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { prisma } from "./lib/prisma.js";
import { emailQueue } from "./queues/email.queue.js";
import sendEmail from "./lib/nodemailer.js";


const __dirname = dirname(fileURLToPath(import.meta.url));
export const logger = Logger.createLogger("development.log");
const app = express();
const PORT = 8000;
const staticFilesPath = join(__dirname, 'templates');




app.use(express.json());
app.use(express.static(staticFilesPath));
app.use(express.urlencoded({ extended: true }));




app.get("/",(req,res)=>{
    res.send("Welcome to Queue Server");
});


app.post('/signup', async(req, res)=>{
    const { email, name } = req.body;

    if(!email || !name){
        return res.status(400).json({
            success : false,
            message: `name and email are required`
        })
    }

    const isUserExist = await prisma.user.findFirst({
        where:{
            email
        }
    });

    if(isUserExist){
        return res.status(400).json({
            success : false,
            message: `User already exist`
        })
    }

    const newUser = await prisma.user.create({
        data:{
            ...req.body
        },
    });


    //Queue System
    await Promise.all(Array(10).fill(1).map((element)=>emailQueue.add(`email-queue`,{
        email,
        name
    })));

    //Normal
    // await Promise.all(Array(10).fill(1).map((element)=>sendEmail({
    //    from: 'shivendrasgeek435@gmail.com',
    //    to: email,
    //    subject: 'Hello from Nodemailer',
    //    text: `Hello ${name}, this is a test email!`
    // })));
    
    return res.status(200).json({
        success : true,
        message: `User created successfully`,
        data: newUser
    });
    
})







app.listen(PORT, ()=>{
    logger.log(`Server is running at ${PORT}`);
});