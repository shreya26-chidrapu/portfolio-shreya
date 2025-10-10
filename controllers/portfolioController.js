

const nodemailer = require("nodemailer");
const sendGridTransport = require("nodemailer-sendgrid-transport");

//transport
const transporter = nodemailer.createTransport(
  sendGridTransport({
    auth: {
      api_key: process.env.API_SENDGRID,
    },
  })
);
const sendEmailController = async  (req,res) => {
   try {
    const{name,email,msg} =  req.body;

    //validation
  if(!name || !email || !msg ){
    return res.status(400).send({
        success: false,
        message: 'please provide all fields',
    });
  }

//email matter
 await transporter.sendMail({
    to: "shreyachidrapu123@gmail.com",
    from: "shreyachidrapu@gmail.com",
    subject: "regarding mern portfolio app",
    html: 
    `
    <h5>Detail Information</h5>
    <ul>
     <li><p><strong> Name :</strong> ${name}</p></li>
     <li><p> <strong>Email : </strong>${email}</p></li>
     <li><p><strong>Message : </strong>${msg}</p></li>
    </ul>
    
    `,
});
//send the email


    return res.status(200).send({
        success:true,
        message:'your message send successfully',
    });
   } catch (error) {
    console.error("Email send error:", error);
    return res.status(500).send({
      success: false,
      message: 'Send email API error',
      error: error.message,
    });
   }
};
module.exports = {sendEmailController};

