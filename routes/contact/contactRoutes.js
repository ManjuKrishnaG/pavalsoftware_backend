const express = require('express');
const {
    createContact,getContact,getContactById,deleteContact
 } = require('../../controllers/contactForm/contactFormController');
const router = express.Router();
const auth = require("../../middlewares/auth")


router.post('/contact', createContact);
router.get('/contact', getContact);
router.get('/contact/:id', getContactById);
router.delete('/contact/:id',auth, deleteContact);








module.exports = router