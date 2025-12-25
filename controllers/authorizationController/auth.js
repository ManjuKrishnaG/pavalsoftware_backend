const crypto = require('crypto');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const Admin = require("../../models/signupModel/signup");
const nodemailer = require('nodemailer');
dotenv.config();
const generateToken = require('../../utils/generateToken')
const blogImageUploadService = require("../../services/blogImageUploadService");

exports.createAdmin = async (req, res) => {
  try {
    const {
      full_name,
      email,
      password,
      role_id
    } = req.body;

    if (!full_name) {
      return res.status(400).json({
        success: false,
        statusCode: 400, message: "Name is required"
      });
    }

    if (!email) {
      return res.status(400).json({
        success: false,
        statusCode: 400, message: "Email is required"
      });
    }

    if (!password) {
      return res.status(400).json({
        success: false,
        statusCode: 400, message: "Password is required"
      });
    }

    if (!role_id) {
      return res.status(400).json({
        success: false,
        statusCode: 400, message: "Role is required"
      });
    }


    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        statusCode: 400, message: "Invalid email format"
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        statusCode: 400, message: "Password must be at least 6 characters long"
      });
    }

    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return res.status(400).json({
        success: false,
        statusCode: 400, message: "Email already registered"
      });
    } else {
      const bcryptSaltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 10;
      const hashedPassword = await bcrypt.hash(password, bcryptSaltRounds);

      const newAdmin = new Admin({
        full_name,
        email,
        password: hashedPassword,
        role_id: role_id
      });

      await newAdmin.save();

      res.status(200).json({
        success: true,
        statusCode: 200,
        message: "Admin registered successfully",
        newAdmin: newAdmin,
      });
    }

  } catch (error) {
    console.error("Error creating admin:", error);
    return res.status(500).json({
      success: false,
      statusCode: 500, message: "Internal server error"
    });
  }
};

exports.loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        statusCode: 400, message: "Email is required"
      });
    }

    if (!password) {
      return res.status(400).json({
        success: false,
        statusCode: 400, message: "Password is required"
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        statusCode: 400, message: "Invalid email format"
      });
    }

    // const admin = await Admin.findOne({ email });
    const admin = await Admin.findOne({ email }).populate('role_id', 'role_name');
    if (!admin) {
      return res.status(400).json({
        success: false,
        statusCode: 400, message: "Invalid email or password"
      });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        statusCode: 400, message: "Invalid email or password"
      });
    }

    const token = generateToken(admin);

    return res.status(200).json({
      success: true,
      statusCode: 200,
      message: "Login successfully",
      token,
      user: {
        id: admin._id,
        full_name: admin.full_name,
        email: admin.email,
        role: admin.role_id?.role_name,
        profile_image: admin.profile_image
      }
    });

  } catch (error) {
    console.error("Error logging in admin:", error);
    return res.status(500).json({
      success: false,
      statusCode: 500, message: "Internal server error"
    });
  }
};

exports.sendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) return res.status(400).json({
      success: false,
      statusCode: 400, message: 'Email is required'
    });

    const user = await Admin.findOne({ email });
    if (!user) return res.status(404).json({
      success: false,
      statusCode: 404, message: 'Email not found'
    });

    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    const expiresAt = Date.now() + 10 * 60 * 1000;

    user.resetOTP = otp;
    user.resetOTPExpires = expiresAt;
    await user.save();

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Your OTP Code',
      text: `Your OTP code is ${otp}. It is valid for 10 minutes.`
    });

    res.status(200).json({
      success: true,
      statusCode: 200,
      message: 'OTP sent successfully'
    });
  } catch (error) {
    console.error('Send OTP Error:', error);
    res.status(500).json({
      success: false,
      statusCode: 500, message: 'Internal server error'
    });
  }
};

exports.verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        statusCode: 400, message: 'Email and OTP are required'
      });
    }

    const user = await Admin.findOne({ email });

    if (!user || user.resetOTP !== otp || Date.now() > user.resetOTPExpires) {
      return res.status(400).json({
        success: false,
        statusCode: 400, message: 'Invalid or expired OTP'
      });
    }

    res.status(200).json({
      success: true,
      statusCode: 200, message: 'OTP verified successfully'
    });
  } catch (error) {
    console.error('OTP verification error:', error);
    res.status(500).json({
      success: false,
      statusCode: 500, message: 'Internal server error'
    });
  }
};

exports.resetPassword = async (req, res) => {
  try {

    const { email, newPassword, confirmPassword } = req.body;

    if (!email || !newPassword || !confirmPassword) {
      return res.status(400).json({
        success: false,
        statusCode: 400, message: 'All fields are required'
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        statusCode: 400, message: 'Passwords do not match'
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        statusCode: 400, message: 'Password must be at least 6 characters'
      });
    }

    const user = await Admin.findOne({ email });
    if (!user) return res.status(404).json({
      success: false,
      statusCode: 404, message: 'User not found'
    });

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    user.resetOTP = undefined;
    user.resetOTPExpires = undefined;

    await user.save();

    res.status(200).json({
      success: true,
      statusCode: 200, message: 'Password reset successfully'
    });
  } catch (error) {
    console.error('Password reset error:', error);
    res.status(500).json({
      success: false,
      statusCode: 500, message: 'Internal server error'
    });
  }
};

exports.updateProfileImage = [
  blogImageUploadService.single("imageFile"),
  async (req, res) => {
    try {
      const { admin_id } = req.params;
      const imageFile = req.file;

      if (!admin_id) {
        return res.status(400).json({
           success: false,
           statusCode: 400,
            message: "Admin Id is required." 
          });
      }

      let imageUrl = imageFile ? imageFile.location : null;

      if (!imageUrl) {
        return res.status(400).json({ 
          success: false,
          statusCode: 400,
           message: "No file uploaded." });
      }

      const existingUser = await Admin.findOne({ _id : admin_id });

      console.log(existingUser,"existingUser>>>>>>>>>>>>>>>..");
      
      if (!existingUser) {
        return res.status(404).json({
           success: false, 
           statusCode: 404,
           message: "User not found." });
      }

      existingUser.profile_image = imageUrl;
      await existingUser.save();

      return res.status(201).json({
        success: true,
        statusCode: 201,
        message: "Profile updated successfully.",
        data: existingUser,
      });
    } catch (error) {
      console.error("Error updating profile:", error);
      return res.status(500).json({
        success: false,
        statusCode: 500,
        message: "Internal server error.",
        error: error.message,
      });
    }
  },
];


exports.getProfileByID = async (req, res) => {
  try {
    const { admin_id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(admin_id)) {
      return res.status(400).json({
        success: false,
        statusCode: 400,
        message: "Invalid admin ID format"
      });
    }
    const userData = await Admin.findById(admin_id)
      .populate('role_id', 'role_name -_id')

    if (!userData) {
      return res.status(404).json({
        success: false,
        statusCode: 404,
        message: "Admin profile not found"
      });
    }

    // Format the response data
    const responseData = {
      id: userData._id,
      full_name: userData.full_name,
      email: userData.email,
      profile_image: userData.profile_image,
      role: userData.role_id?.role_name || 'No role assigned',
      is_active: userData.is_active,
      created_at: userData.createdAt
    };

    res.status(200).json({
      success: true,
      statusCode: 200,
      message: "Admin profile fetched successfully",
      userData: responseData
    });

  } catch (error) {
    console.error("Error fetching admin profile:", error);
    res.status(500).json({
      success: false,
      statusCode: 500,
      message: 'Internal server error while fetching profile',
      error: error.message
    });
  }
};
