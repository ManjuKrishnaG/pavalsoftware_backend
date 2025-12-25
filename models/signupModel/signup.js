const mongoose = require('mongoose');


const signupSchema = new mongoose.Schema({
  full_name: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  profile_image: { type: String },
  resetOTP: { type: String },
  // role_id: { type: String, required: true },
   role_id: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Roles',  // Reference to the Roles model
    required: true 
  },
  resetOTPExpires: { type: Date },
  is_active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  created_by: { type: String }

});

const SignupModel = mongoose.model('Signup', signupSchema);

module.exports = SignupModel;

