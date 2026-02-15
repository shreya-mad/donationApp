const {paymentController,getKey,paymentVerificationController}=require('../controllers/paymentController');
const express=require('express');

const paymentRountes=express.Router();
paymentRountes.post('/process-payment',paymentController);
paymentRountes.get('/getkey',getKey);
paymentRountes.post('/verify-payment',paymentVerificationController);

module.exports=paymentRountes;
