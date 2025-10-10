const express = require('express');

const { sendEmailController } = require('../controllers/portfolioController')

const router = express.Router();

 
//routes
router.post('/sendEmail', sendEmailController);

//export
module.exports = router;