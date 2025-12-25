const mongoose = require('mongoose');


const pavalWebContactFormSchema = new mongoose.Schema({
  first_name: { type: String },
  email: { type: String },
  contact_number: { type:String},
  content: { type: String },
  subject: { type: String },
  user_location: { type: String },
  is_active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  created_by: { type: String }

});

const PavalWebContactFormModel = mongoose.model('PavalWebContactForm', pavalWebContactFormSchema);

module.exports = PavalWebContactFormModel;
