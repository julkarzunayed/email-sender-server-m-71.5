const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();
const nodemailer = require('nodemailer');

const app = express();
const port = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());


//Email API -----------
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_SENDER_EMAIL,
        pass: process.env.EMAIL_SENDER_PASS
    }
})

app.post('/message-sender', async (req, res) => {
    const messageInfo = req.body;
    console.log(messageInfo)
    try {
        const emailObj = {
            from: `"Message Sender" ${messageInfo.email}`,
            to: "julkarnainzunayed@gmail.com",
            subject: messageInfo.subject,
            html: `
                <h2>Hi there, I made a email sender.</h2>
                <br/>
                <br/>
                <br/>
                <h1>Message By Message Sender</h1>
                <br/>
                <br/>
                <h1><strong>${messageInfo.name}</strong><h1/>
                <br/>
                <p> The message is : ${messageInfo.message} <p/>
                <br/>
                <br/>
                <p>If You face any issue, please reply to the email address.<p/>
                <button>Click Here</button>
            `
        };

        const emailInfo = await transporter.sendMail(emailObj);
        console.log('email sent', emailInfo)

        res.send(emailInfo)


    } catch (error) {
        console.log('email error:', error)
    }
})


app.get('/', (req, res) => {
    res.send(`Backend is running on Port : ${port}`)
})

app.listen(port, () => {
    console.log(`Backend is running on Port : ${port}`)

})