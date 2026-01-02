import nodemailer from 'nodemailer';

// 1️⃣ Create a transporter
let transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'shivendrasgeek435@gmail.com',     // replace with your email
        pass: 'itrm cqpc ymfw twic'         // see note below
    }
});

// 2️⃣ Set email options
// let mailOptions = {
//     from: 'YOUR_EMAIL@gmail.com',       // sender address
//     to: 'RECIPIENT_EMAIL@gmail.com',   // recipient
//     subject: 'Hello from Nodemailer',  // subject line
//     text: 'This is a test email!'      // plain text body
// };

// 3️⃣ Send email
const sendEmail = (mailOptions) =>{
        transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.log('Error:', error);
        } else {
            console.log('Email sent:', info.response);
        }
    });
}

export default sendEmail;