
// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
// import config from "config";
// import registerModel from "../models/Users.js";
// import sendEmail from "../workers/sendEmail.js";
// import sendSMS from "../workers/sendSMS.js";

// // ✅ REGISTER USER
// export const registerUser = async (req, res) => {
//   try {
//     const { email, psw, fullname, phone, role } = req.body;

//     // Check if already registered
//     const existingUser = await registerModel.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ error: "You have already registered" });
//     }

//     // Hash password
//     const hashedPassword = await bcrypt.hash(psw, 12);

//     // Generate verification tokens
//     const emailToken = (Math.random() + 1).toString(36).substring(2);
//     const smsToken = (Math.random() + 1).toString(36).substring(2);

//     // Create user
//     const newUser = new registerModel({
//       ...req.body,
//       psw: hashedPassword,
//       verifyToken: { email: emailToken, phone: smsToken },
//     });

//     await newUser.save();

//     // Send verification email
//     await sendEmail({
//       to: email,
//       subject: "Disaster Relief Portal - Email Verification",
//       body: `
//         Hello ${fullname},<br/>
//         Please click below to verify your email:<br/>
//         <a href="http://localhost:5000/api/user/verify/email/${emailToken}">Verify Email</a>
//       `,
//     });

//     // Send verification SMS
//     await sendSMS({
//       phone,
//       body: `Hey ${fullname}, verify your number: http://localhost:5000/api/user/verify/phone/${smsToken}`,
//     });

//     res.status(200).json({
//       success: true,
//       msg: "User Registered Successfully!",
//       role,
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// };

// // ✅ LOGIN USER
// export const loginUser = async (req, res) => {
//   try {
//     const { email, psw } = req.body;

//     const user = await registerModel.findOne({ email });
//     if (!user) {
//       return res.status(400).json({ error: "This email is not registered" });
//     }

//     const isPasswordMatch = await bcrypt.compare(psw, user.psw);
//     if (!isPasswordMatch) {
//       return res.status(400).json({ error: "Incorrect password" });
//     }

//     // Generate JWT token
//     const payload = { user_id: user._id, email: user.email, role: user.role };
//     const token = jwt.sign(payload, config.get("SECRET_KEYS.JWT"), {
//       expiresIn: "1h",
//     });

//     res.status(200).json({
//       success: true,
//       msg: "Login successful",
//       token,
//       role: user.role,
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// };

// // ✅ VERIFY EMAIL
// export const verifyEmail = async (req, res) => {
//   try {
//     const token = req.params.token;
//     const user = await registerModel.findOne({ "verifyToken.email": token });

//     if (!user) return res.status(400).send("<h1>Invalid verification token</h1>");
//     if (user.userVerified.email)
//       return res.status(200).send("<h1>Email is already verified</h1>");

//     user.userVerified.email = true;
//     await user.save();

//     res.status(200).send("<h1>Email verified successfully!</h1>");
//   } catch (error) {
//     console.error(error);
//     res.status(500).send("<h1>Internal Server Error</h1>");
//   }
// };

// // ✅ VERIFY PHONE
// export const verifyPhone = async (req, res) => {
//   try {
//     const token = req.params.token;
//     const user = await registerModel.findOne({ "verifyToken.phone": token });

//     if (!user) return res.status(400).send("<h1>Invalid verification token</h1>");
//     if (user.userVerified.phone)
//       return res.status(200).send("<h1>Phone already verified</h1>");

//     user.userVerified.phone = true;
//     await user.save();

//     res.status(200).send("<h1>Phone verified successfully!</h1>");
//   } catch (error) {
//     console.error(error);
//     res.status(500).send("<h1>Internal Server Error</h1>");
//   }
// };

// // ✅ AUTH CHECK
// export const authCheck = async (req, res) => {
//   try {
//     const decoded = jwt.verify(
//       req.headers["token"],
//       config.get("SECRET_KEYS.JWT")
//     );
//     res.status(200).json({ status: true, user: decoded });
//   } catch (error) {
//     console.error(error);
//     res.status(401).json({ error: "Token expired or invalid" });
//   }
// };

// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
// import config from "config";
// import registerModel from "../models/Users.js";
// import sendEmail from "../workers/sendEmail.js";
// import sendSMS from "../workers/sendSMS.js";

// // ✅ REGISTER USER
// export const registerUser = async (req, res) => {
//   try {
//     const { email, psw, fullname, phone, role, verificationType } = req.body;

//     // Check if already registered
//     const existingUser = await registerModel.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ error: "You have already registered" });
//     }

//     // Hash password
//     const hashedPassword = await bcrypt.hash(psw, 12);

//     // Generate verification tokens
//     const emailToken = (Math.random() + 1).toString(36).substring(2);
//     const smsToken = (Math.random() + 1).toString(36).substring(2);

//     // Create new user (unverified)
//     const newUser = new registerModel({
//       ...req.body,
//       psw: hashedPassword,
//       verifyToken: { email: emailToken, phone: smsToken },
//       userVerified: { email: false, phone: false }
//     });

//     await newUser.save();

//     // ✅ Send verification only based on user's choice
//     if (verificationType === "email") {
//       await sendEmail({
//         to: email,
//         subject: "Disaster Relief Portal - Email Verification",
//         body: `
//           Hello ${fullname},<br/>
//           Please click below to verify your email:<br/>
//           <a href="http://localhost:5000/api/user/verify/email/${emailToken}">Verify Email</a>
//         `,
//       });
//       return res.status(200).json({
//         success: true,
//         msg: "Verification email sent. Please verify your email.",
//       });
//     }

//     if (verificationType === "phone") {
//       await sendSMS({
//         phone,
//         body: `Hey ${fullname}, verify your number: http://localhost:5000/api/user/verify/phone/${smsToken}`,
//       });
//       return res.status(200).json({
//         success: true,
//         msg: "Verification SMS sent. Please verify your phone number.",
//       });
//     }

//     return res.status(400).json({ error: "Please select verification method (email/phone)" });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// };

// // ✅ LOGIN USER
// export const loginUser = async (req, res) => {
//   try {
//     const { email, psw } = req.body;
//     const user = await registerModel.findOne({ email });
//     if (!user) return res.status(400).json({ error: "Email not registered" });

//     const isPasswordMatch = await bcrypt.compare(psw, user.psw);
//     if (!isPasswordMatch) return res.status(400).json({ error: "Incorrect password" });

//     // 🚫 Block login until verified
//     if (!user.userVerified.email && !user.userVerified.phone) {
//       return res.status(403).json({ error: "Please verify your account before login." });
//     }

//     const payload = { user_id: user._id, email: user.email, role: user.role };
//     const token = jwt.sign(payload, config.get("JWT_SECRET"), { expiresIn: "1h" });

//     res.status(200).json({
//       success: true,
//       msg: "Login successful",
//       token,
//       role: user.role,
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// };

// // ✅ VERIFY EMAIL
// export const verifyEmail = async (req, res) => {
//   try {
//     const token = req.params.token;
//     const user = await registerModel.findOne({ "verifyToken.email": token });

//     if (!user) return res.status(400).send("<h1>Invalid verification token</h1>");
//     if (user.userVerified.email)
//       return res.status(200).send("<h1>Email is already verified</h1>");

//     user.userVerified.email = true;
//     await user.save();

//     res.status(200).send("<h1>Email verified successfully! You can now login.</h1>");
//   } catch (error) {
//     console.error(error);
//     res.status(500).send("<h1>Internal Server Error</h1>");
//   }
// };

// // ✅ VERIFY PHONE
// export const verifyPhone = async (req, res) => {
//   try {
//     const token = req.params.token;
//     const user = await registerModel.findOne({ "verifyToken.phone": token });

//     if (!user) return res.status(400).send("<h1>Invalid verification token</h1>");
//     if (user.userVerified.phone)
//       return res.status(200).send("<h1>Phone already verified</h1>");

//     user.userVerified.phone = true;
//     await user.save();

//     res.status(200).send("<h1>Phone verified successfully! You can now login.</h1>");
//   } catch (error) {
//     console.error(error);
//     res.status(500).send("<h1>Internal Server Error</h1>");
//   }
// };
// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
// import config from "config";
// import registerModel from "../models/Users.js";
// import sendEmail from "../workers/sendEmail.js";
// import sendSMS from "../workers/sendSMS.js";

// // ✅ REGISTER USER
// export const registerUser = async (req, res) => {
//   try {
//     const { email, psw, fullname, phone, role, verificationMethod } = req.body;

//     // Check if already registered
//     const existingUser = await registerModel.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ error: "You have already registered" });
//     }

//     // Hash password
//     const hashedPassword = await bcrypt.hash(psw, 12);

//     // Generate verification tokens
//     const emailToken = (Math.random() + 1).toString(36).substring(2);
//     const smsToken = (Math.random() + 1).toString(36).substring(2);

//     // Create user (not verified yet)
//     const newUser = new registerModel({
//       ...req.body,
//       psw: hashedPassword,
//       verifyToken: { email: emailToken, phone: smsToken },
//       userVerified: { email: false, phone: false },
//     });

//     await newUser.save();

//     // Send verification email or SMS based on user’s choice
//     if (verificationMethod === "email") {
//       await sendEmail({
//         to: email,
//         subject: "Disaster Relief Portal - Verify Your Email",
//         body: `
//           <p>Hello ${fullname},</p>
//           <p>Please click below to verify your email:</p>
//           <a href="http://localhost:5000/api/user/verify/email/${emailToken}">
//             Verify Email
//           </a>
//         `,
//       });
//       return res.status(200).json({
//         success: true,
//         msg: "Verification email sent! Please check your inbox.",
//         verificationType: "email",
//       });
//     } else if (verificationMethod === "phone") {
//       await sendSMS({
//         phone,
//         body: `Hi ${fullname}, verify your number: http://localhost:5000/api/user/verify/phone/${smsToken}`,
//       });
//       return res.status(200).json({
//         success: true,
//         msg: "Verification SMS sent! Please check your phone.",
//         verificationType: "phone",
//       });
//     } else {
//       return res.status(400).json({ error: "Invalid verification method." });
//     }
//   } catch (error) {
//     console.error("Registration Error:", error);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// };

// // ✅ LOGIN USER
// export const loginUser = async (req, res) => {
//   try {
//     const { email, psw } = req.body;

//     const user = await registerModel.findOne({ email });
//     if (!user) {
//       return res.status(400).json({ error: "This email is not registered" });
//     }

//     const isPasswordMatch = await bcrypt.compare(psw, user.psw);
//     if (!isPasswordMatch) {
//       return res.status(400).json({ error: "Incorrect password" });
//     }

//     // Check if user is verified
//     if (!user.userVerified.email && !user.userVerified.phone) {
//       return res
//         .status(403)
//         .json({ error: "Please verify your email or phone first." });
//     }

//     // Generate JWT token
//     const payload = { user_id: user._id, email: user.email, role: user.role };
//     const token = jwt.sign(payload, config.get("SECRET_KEYS.JWT"), {
//       expiresIn: "1h",
//     });

//     res.status(200).json({
//       success: true,
//       msg: "Login successful",
//       token,
//       role: user.role,
//     });
//   } catch (error) {
//     console.error("Login Error:", error);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// };

// // ✅ VERIFY EMAIL
// export const verifyEmail = async (req, res) => {
//   try {
//     const token = req.params.token;
//     const user = await registerModel.findOne({ "verifyToken.email": token });

//     if (!user) return res.status(400).send("<h1>Invalid verification token</h1>");
//     if (user.userVerified.email)
//       return res.status(200).send("<h1>Email already verified</h1>");

//     user.userVerified.email = true;
//     await user.save();

//     res.status(200).send("<h1>Email verified successfully!</h1>");
//   } catch (error) {
//     console.error(error);
//     res.status(500).send("<h1>Internal Server Error</h1>");
//   }
// };

// // ✅ VERIFY PHONE
// export const verifyPhone = async (req, res) => {
//   try {
//     const token = req.params.token;
//     const user = await registerModel.findOne({ "verifyToken.phone": token });

//     if (!user) return res.status(400).send("<h1>Invalid verification token</h1>");
//     if (user.userVerified.phone)
//       return res.status(200).send("<h1>Phone already verified</h1>");

//     user.userVerified.phone = true;
//     await user.save();

//     res.status(200).send("<h1>Phone verified successfully!</h1>");
//   } catch (error) {
//     console.error(error);
//     res.status(500).send("<h1>Internal Server Error</h1>");
//   }
// };

// // ✅ AUTH CHECK
// export const authCheck = async (req, res) => {
//   try {
//     const decoded = jwt.verify(
//       req.headers["token"],
//       config.get("SECRET_KEYS.JWT")
//     );
//     res.status(200).json({ status: true, user: decoded });
//   } catch (error) {
//     console.error(error);
//     res.status(401).json({ error: "Token expired or invalid" });
//   }
// };





// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
// import config from "config";
// import registerModel from "../models/Users.js";
// import sendEmail from "../workers/sendEmail.js";
// import sendSMS from "../workers/sendSMS.js";

// // ✅ REGISTER USER
// export const registerUser = async (req, res) => {
//   try {
//     const { email, psw, fullname, phone, role, verificationType } = req.body;

//     // Check if already registered
//     const existingUser = await registerModel.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ error: "You have already registered" });
//     }

//     // ✅ Validate verification type before saving
//     if (!["email", "phone"].includes(verificationType)) {
//       return res.status(400).json({ error: "Invalid verification method." });
//     }

//     // Hash password
//     const hashedPassword = await bcrypt.hash(psw, 12);

//     // Generate verification tokens
//     const emailToken = (Math.random() + 1).toString(36).substring(2);
//     const smsToken = (Math.random() + 1).toString(36).substring(2);

//     // Create user (not verified yet)
//     const newUser = new registerModel({
//       ...req.body,
//       psw: hashedPassword,
//       verifyToken: { email: emailToken, phone: smsToken },
//       userVerified: { email: false, phone: false },
//     });

//     await newUser.save();

//     // Send verification email or SMS based on user’s choice
//     if (verificationType === "email") {
//       await sendEmail({
//         to: email,
//         subject: "Disaster Relief Portal - Verify Your Email",
//         body: `
//           <p>Hello ${fullname},</p>
//           <p>Please click below to verify your email:</p>
//           <a href="http://localhost:5000/api/user/verify/email/${emailToken}">
//             Verify Email
//           </a>
//         `,
//       });

//       return res.status(200).json({
//         success: true,
//         msg: "Verification email sent! Please check your inbox.",
//         verificationType: "email",
//       });
//     } else if (verificationType === "phone") {
//       await sendSMS({
//         phone,
//         body: `Hi ${fullname}, verify your number: http://localhost:5000/api/user/verify/phone/${smsToken}`,
//       });

//       return res.status(200).json({
//         success: true,
//         msg: "Verification SMS sent! Please check your phone.",
//         verificationType: "phone",
//       });
//     }
//   } catch (error) {
//     console.error("Registration Error:", error);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// };

// // ✅ LOGIN USER
// export const loginUser = async (req, res) => {
//   try {
//     const { email, psw } = req.body;

//     const user = await registerModel.findOne({ email });
//     if (!user) {
//       return res.status(400).json({ error: "This email is not registered" });
//     }

//     const isPasswordMatch = await bcrypt.compare(psw, user.psw);
//     if (!isPasswordMatch) {
//       return res.status(400).json({ error: "Incorrect password" });
//     }

//     // Check if user is verified
//     if (!user.userVerified.email && !user.userVerified.phone) {
//       return res
//         .status(403)
//         .json({ error: "Please verify your email or phone first." });
//     }

//     // Generate JWT token
//     const payload = { user_id: user._id, email: user.email, role: user.role };
//     const token = jwt.sign(payload, config.get("SECRET_KEYS.JWT"), {
//       expiresIn: "1h",
//     });

//     res.status(200).json({
//       success: true,
//       msg: "Login successful",
//       token,
//       role: user.role,
//     });
//   } catch (error) {
//     console.error("Login Error:", error);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// };

// // ✅ VERIFY EMAIL
// export const verifyEmail = async (req, res) => {
//   try {
//     const token = req.params.token;
//     const user = await registerModel.findOne({ "verifyToken.email": token });

//     if (!user) return res.status(400).send("<h1>Invalid verification token</h1>");
//     if (user.userVerified.email)
//       return res.status(200).send("<h1>Email already verified</h1>");

//     user.userVerified.email = true;
//     await user.save();

//     res.status(200).send("<h1>Email verified successfully!</h1>");
//   } catch (error) {
//     console.error(error);
//     res.status(500).send("<h1>Internal Server Error</h1>");
//   }
// };

// // ✅ VERIFY PHONE
// export const verifyPhone = async (req, res) => {
//   try {
//     const token = req.params.token;
//     const user = await registerModel.findOne({ "verifyToken.phone": token });

//     if (!user) return res.status(400).send("<h1>Invalid verification token</h1>");
//     if (user.userVerified.phone)
//       return res.status(200).send("<h1>Phone already verified</h1>");

//     user.userVerified.phone = true;
//     await user.save();

//     res.status(200).send("<h1>Phone verified successfully!</h1>");
//   } catch (error) {
//     console.error(error);
//     res.status(500).send("<h1>Internal Server Error</h1>");
//   }
// };

// // ✅ AUTH CHECK
// export const authCheck = async (req, res) => {
//   try {
//     const decoded = jwt.verify(
//       req.headers["token"],
//       config.get("SECRET_KEYS.JWT")
//     );
//     res.status(200).json({ status: true, user: decoded });
//   } catch (error) {
//     console.error(error);
//     res.status(401).json({ error: "Token expired or invalid" });
//   }
// };

import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import config from "config";
import registerModel from "../models/Users.js";
import sendEmail from "../workers/sendEmail.js";
import sendSMS from "../workers/sendSMS.js";

// ✅ REGISTER USER
export const registerUser = async (req, res) => {
  try {
    const { email, psw, fullname, phone } = req.body;

    // Check if user already exists
    const found = await registerModel.findOne({ email });
    if (found) {
      return res.status(400).json({ error: "You have already registered" });
    }

    // Hash password
    const hash = await bcrypt.hash(psw, 12);
    req.body.psw = hash;

    // Tokens for email & phone verification
    const emailToken = (Math.random() + 1).toString(36).substring(2);
    const smsToken = (Math.random() + 1).toString(36).substring(2);

    // Save user
    const formData = new registerModel(req.body);
    formData.verifyToken.email = emailToken;
    formData.verifyToken.phone = smsToken;
    await formData.save();

    // Send verification email
    await sendEmail({
      to: email,
      subject: "Disaster Relief Platform - Verify Your Account",
      body: `
        Hello ${fullname}, <br/>
        Welcome to the Disaster Relief Platform!<br/>
        Please verify your email: 
        <a href="http://localhost:5000/api/user/verify/email/${emailToken}">Click Here</a><br/><br/>
        Thank you,<br/>
        <b>Team Disaster</b>
      `,
    });

    // Send SMS verification
    const url = `http://localhost:5000/api/user/verify/phone/${smsToken}`;
    await sendSMS({
      phone,
      body: `Hey ${fullname}, verify your phone here: ${url}\nThank You, Team Disaster.`,
    });

    res.status(200).json({ success: "User Registered Successfully!" });
  } catch (error) {
    console.error("Registration Error:", error);
    res.status(500).json({ error: "Internal Server Error, Try Again" });
  }
};

// ✅ LOGIN USER
export const loginUser = async (req, res) => {
  try {
    const { email, psw } = req.body;
    const userData = await registerModel.findOne({ email });

    if (!userData)
      return res
        .status(404)
        .json({ error: "This email is not associated with any account" });

    const isMatch = await bcrypt.compare(psw, userData.psw);
    if (!isMatch) return res.status(401).json({ error: "Incorrect Password!" });

    // Generate JWT
    const payload = { user_id: userData._id, email: userData.email };
    const jsonToken = jwt.sign(payload, config.get("SECRET_KEYS.JWT"), {
      expiresIn: "1h",
    });

    res.status(200).json({ status: "User verified!", token: jsonToken });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// ✅ VERIFY EMAIL
export const verifyEmail = async (req, res) => {
  try {
    const token = req.params.token;
    const userData = await registerModel.findOne({ "verifyToken.email": token });

    if (!userData)
      return res.status(404).send("<h1>Invalid or expired token</h1>");
    if (userData.userVerified.email)
      return res.status(200).send("<h1>Email already verified</h1>");

    userData.userVerified.email = true;
    await userData.save();

    res.status(200).send("<h1>Email verified successfully!</h1>");
  } catch (error) {
    console.error("Email Verification Error:", error);
    res.status(500).send("<h1>Internal Server Error, Try Again!</h1>");
  }
};

// ✅ VERIFY PHONE
export const verifyPhone = async (req, res) => {
  try {
    const token = req.params.token;
    const userData = await registerModel.findOne({ "verifyToken.phone": token });

    if (!userData)
      return res.status(404).send("<h1>Invalid or expired token</h1>");
    if (userData.userVerified.phone)
      return res.status(200).send("<h1>Phone already verified</h1>");

    userData.userVerified.phone = true;
    await userData.save();

    res.status(200).send("<h1>Phone verified successfully!</h1>");
  } catch (error) {
    console.error("Phone Verification Error:", error);
    res.status(500).send("<h1>Internal Server Error, Try Again!</h1>");
  }
};
