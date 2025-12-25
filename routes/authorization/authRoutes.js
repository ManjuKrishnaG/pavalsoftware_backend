const express = require('express');
const {
    createAdmin,loginAdmin,sendOTP,verifyOTP,resetPassword,updateProfileImage,getProfileByID
 } = require('../../controllers/authorizationController/auth');
const router = express.Router();

router.post('/sign-up', createAdmin);
router.post('/login',loginAdmin);
router.post('/send-otp', sendOTP);
router.post('/verify-otp', verifyOTP);
router.post('/reset-password', resetPassword);
router.put('/update-profile-image/:admin_id',updateProfileImage);
router.get('/update-profile-image/:admin_id',getProfileByID);




module.exports = router