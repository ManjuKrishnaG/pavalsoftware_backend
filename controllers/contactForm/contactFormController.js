const Joi = require('joi');
const nodemailer = require('nodemailer');
const PavalWebContactFormModel = require('../../models/contactModel/contactForm');
const { adminEmailTemplate } = require("../../services/adminEmailTemplate");
const { userEmailTemplate } = require("../../services/userEmailTemplate");

exports.createContact = async (req, res) => {
  try {

    const newContact = new PavalWebContactFormModel({
      first_name: req.body.first_name,
      email: req.body.email,
      contact_number: req.body.contact_number,
      content: req.body.content,
      subject: req.body.subject,
      user_location: req.body.user_location

    });

    const data = await newContact.save();

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    const adminMailOptions = {
      from: req.body.email,
      to: process.env.EMAIL_USER,
      subject: 'New Contact Form Submission',
      html: adminEmailTemplate({
        first_name: req.body.first_name,
        email: req.body.email,
        contact_number: req.body.contact_number,
        content: req.body.content
      }),
    };

    const userMailOptions = {
      from: process.env.EMAIL_USER,
      to: req.body.email,
      subject: 'Thank you for contacting us!',
      html: userEmailTemplate({ first_name: req.body.first_name }),
    };

    await transporter.sendMail(adminMailOptions);
    await transporter.sendMail(userMailOptions);

    res.status(200).json({
      success: true,
      statusCode: 200,
      message: "Contact Uploaded Successfully",
      data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      statusCode: 500,
      message: 'Error adding contact',
      error: error.message
    });
  }
}

exports.getContact = async (req, res) => {
  try {

    let { page = 1, limit = 5, search = '' } = req.query;

    page = Math.max(1, parseInt(page)) || 1;
    limit = Math.max(1, parseInt(limit)) || 5;

    const searchQuery = search
      ? {
        $or: [
          { first_name: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } },
          { content: { $regex: search, $options: 'i' } },
          { contact_number: { $regex: search, $options: 'i' } },
          { user_location: { $regex: search, $options: 'i' } },
          { subject: { $regex: search, $options: 'i' } },

        ]
      }
      : {};


    const total = await PavalWebContactFormModel.countDocuments(searchQuery);

    const contactData = await PavalWebContactFormModel.find(searchQuery)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.status(200).json({
      success: true,
      statusCode: 200,
      message: "Contacts fetched successfully",
      contactData,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalItems: total,
        itemsPerPage: limit
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      statusCode: 500,
      message: 'Error fetching contacts',
      error: error.message
    });
  }
};

exports.getContactById = async (req, res) => {
  try {
    const contactId = req.params.id;
    const contactData = await PavalWebContactFormModel.findById(contactId);

    if (!contactData) {
      return res.status(404).json({
        success: false,
        statusCode: 404, message: "contact Data Not Found"
      });
    }

    res.status(200).json({
      success: true,
      statusCode: 200,
      message: "contact fetching Successfully",
      contactData
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      statusCode: 500,
      message: 'Error fetching contact',
      error: error.message
    })
  }
}

exports.deleteContact = async (req, res) => {
  try {
    const contactId = req.params.id;
    const contactData = await PavalWebContactFormModel.findById(contactId);

    if (!contactData) {
      return res.status(404).json({
        success: false,
        statusCode: 404, message: "contact Data Not Found"
      });
    }

    await PavalWebContactFormModel.findByIdAndDelete(contactId);

    res.status(200).json({
      success: true,
      statusCode: 200,
      message: "contact Data Deleted Successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      statusCode: 500,
      message: 'Error deleting contact',
      error: error.message
    })
  }
};
