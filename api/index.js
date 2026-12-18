




// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import nodemailer from "nodemailer";

// dotenv.config();

// const app = express();



// app.use(
//   cors({
//     origin: [
//       "http://localhost:5173", // Vite localhost
//       "https://oakridgepestcontrol.uk",
//       "https://www.oakridgepestcontrol.uk",
//       "https://oakridge-frontend.vercel.app",
//     ],
//     credentials: true,
//   })
// );

// app.use(express.json());

// // Root Route
// app.get("/", (req, res) => {
//   res.send("oakridge Backend Server is running");
// });

// // BRAND CONFIGURATION (Updated from Logo)
// const BRAND_NAME = "Oakridge pest control";
// const BRAND_ORANGE = "#E66E26";
// const BRAND_GREY = "#464749";
// const BRAND_CREAM = "#FAF9F6";
// const BRAND_DARK = "#1E2022";

// // MAIN CONTACT FORM
// app.post("/api/contact", async (req, res) => {
//   try {
//     const { name, email, phone, postcode, service, message } = req.body;

//     if (!name || !phone || !postcode || !message || !email) {
//       return res.status(400).json({
//         success: false,
//         message: "Name, email, phone number, postcode and message are required",
//       });
//     }

//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     await transporter.sendMail({
//       from: `"${BRAND_NAME}" <${process.env.EMAIL_USER}>`,
//       to: process.env.RECEIVER_EMAIL,
//       replyTo: email,
//       subject: `[Oakridge pest control lead] 🚨 New Job: ${service || "Contact Form Submission"}`,
//       html: `
//         <!DOCTYPE html>
//         <html lang="en">
//         <head>
//           <meta charset="utf-8" />
//           <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//           <title>New Prime Shield Enquiry</title>
//         </head>

//         <body style="margin:0; padding:40px 10px; background-color:${BRAND_CREAM}; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
//           <div style="max-width:520px; margin:0 auto; background-color:#ffffff; border-radius:16px; overflow:hidden; box-shadow:0 12px 30px rgba(70,71,73,0.15); border:1px solid rgba(70,71,73,0.12);">
            
//             <div style="background:linear-gradient(135deg, ${BRAND_DARK} 0%, ${BRAND_GREY} 100%); padding:36px 22px; text-align:center; border-bottom:4px solid ${BRAND_ORANGE};">
//               <div style="font-size:38px; margin-bottom:10px;">🛡️</div>
//               <h1 style="margin:0; font-size:23px; font-weight:900; color:#ffffff; text-transform:uppercase; letter-spacing:-0.03em;">
//                 New Enquiry<br/>Received
//               </h1>
//               <p style="margin:10px 0 0; color:${BRAND_ORANGE}; font-size:12px; font-weight:800; text-transform:uppercase; letter-spacing:0.12em;">
//                 ${BRAND_NAME}
//               </p>
//             </div>

//             <div style="padding:30px 25px; color:#3f3f46;">
//               <p style="margin:0 0 10px; font-size:15px; font-weight:800; color:${BRAND_GREY};">
//                 Hello oakridge Team,
//               </p>

//               <p style="margin:0 0 25px; font-size:13px; color:#71717a; line-height:1.6;">
//                 A new customer enquiry has been submitted through the website. Customer details are below:
//               </p>

//               ${[
//                 ["Name", name, "#111827"],
//                 ["Email", `<a href="mailto:${email}" style="color:${BRAND_ORANGE}; text-decoration:none;">${email}</a>`, BRAND_ORANGE],
//                 ["Postcode", postcode, "#111827"],
//                 ["Phone Number", `<a href="tel:${phone}" style="color:#111827; text-decoration:none;">${phone}</a>`, "#111827"],
//                 ["Requested Service", service || "Not selected", BRAND_ORANGE],
//               ]
//                 .map(
//                   ([label, value, color]) => `
//                     <div style="background-color:${BRAND_CREAM}; padding:14px 18px; margin-bottom:10px; border-radius:8px; border:1px solid rgba(70,71,73,0.1);">
//                       <table style="width:100%; border-collapse:collapse;">
//                         <tr>
//                           <td style="color:#71717a; font-size:13px; font-weight:600; width:38%;">${label}</td>
//                           <td style="color:${color}; font-size:13px; font-weight:800; text-align:right; word-break:break-word;">${value}</td>
//                         </tr>
//                       </table>
//                     </div>
//                   `
//                 )
//                 .join("")}

//               <div style="margin-top:20px;">
//                 <h4 style="margin:0 0 10px; font-size:11px; font-weight:800; color:${BRAND_GREY}; text-transform:uppercase; letter-spacing:0.08em;">
//                   Message Details
//                 </h4>

//                 <div style="background-color:${BRAND_CREAM}; border:1px solid rgba(70,71,73,0.1); border-radius:10px; padding:16px; font-size:13px; line-height:1.7; color:#3f3f46; font-style:italic;">
//                   "${message}"
//                 </div>
//               </div>

//               <p style="margin:30px 0 0; font-size:12px; color:#71717a; font-style:italic; text-align:center;">
//                 Please review and follow up with this lead as soon as possible.
//               </p>
//             </div>

//             <div style="padding:18px; background-color:${BRAND_GREY}; text-align:center; border-top:1px solid rgba(230,110,38,0.25);">
//               <p style="margin:0; font-size:10px; color:#ffffff;">
//                 Automated secure notification system for ${BRAND_NAME}.
//               </p>
//             </div>
//           </div>
//         </body>
//         </html>
//       `,
//     });

//     res.status(200).json({
//       success: true,
//       message: "Message sent successfully",
//     });
//   } catch (error) {
//     console.error("Email Error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Email sending failed",
//     });
//   }
// });

// // QUICK CALLBACK FORM
// app.post("/api/callback", async (req, res) => {
//   try {
//     const { name, postcode, phone } = req.body;

//     if (!name || !postcode || !phone) {
//       return res.status(400).json({
//         success: false,
//         message: "Name, postcode, and phone number are required for call back",
//       });
//     }

//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     await transporter.sendMail({
//       from: `"${BRAND_NAME}" <${process.env.EMAIL_USER}>`,
//       to: process.env.RECEIVER_EMAIL,
//       subject: `[Oakridge pest control Callback] 📞 Quick Request from ${name}`,
//       html: `
//         <!DOCTYPE html>
//         <html lang="en">
//         <head>
//           <meta charset="utf-8" />
//           <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//           <title>Callback Request</title>
//         </head>

//         <body style="margin:0; padding:40px 10px; background-color:${BRAND_CREAM}; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
//           <div style="max-width:520px; margin:0 auto; background-color:#ffffff; border-radius:16px; overflow:hidden; box-shadow:0 12px 30px rgba(70,71,73,0.15); border:1px solid rgba(70,71,73,0.12);">
            
//             <div style="background:linear-gradient(135deg, ${BRAND_DARK} 0%, ${BRAND_GREY} 100%); padding:36px 22px; text-align:center; border-bottom:4px solid ${BRAND_ORANGE};">
//               <div style="font-size:38px; margin-bottom:10px;">📞</div>
//               <h1 style="margin:0; font-size:23px; font-weight:900; color:#ffffff; text-transform:uppercase; letter-spacing:-0.03em;">
//                 Call Back<br/>Requested
//               </h1>
//               <p style="margin:10px 0 0; color:${BRAND_ORANGE}; font-size:12px; font-weight:800; text-transform:uppercase; letter-spacing:0.12em;">
//                 ${BRAND_NAME}
//               </p>
//             </div>

//             <div style="padding:30px 25px; color:#3f3f46;">
//               <p style="margin:0 0 10px; font-size:15px; font-weight:800; color:${BRAND_GREY};">
//                 Hello knockout Team,
//               </p>

//               <p style="margin:0 0 25px; font-size:13px; color:#71717a; line-height:1.6;">
//                 A user requested an immediate callback through the website. Details below:
//               </p>

//               ${[
//                 ["Name", name],
//                 ["Postcode", postcode],
//                 ["Phone Number", `<a href="tel:${phone}" style="color:${BRAND_ORANGE}; text-decoration:none;">${phone}</a>`],
//               ]
//                 .map(
//                   ([label, value]) => `
//                     <div style="background-color:${BRAND_CREAM}; padding:14px 18px; margin-bottom:10px; border-radius:8px; border:1px solid rgba(70,71,73,0.1);">
//                       <table style="width:100%; border-collapse:collapse;">
//                         <tr>
//                           <td style="color:#71717a; font-size:13px; font-weight:600; width:38%;">${label}</td>
//                           <td style="color:#111827; font-size:13px; font-weight:800; text-align:right; word-break:break-word;">${value}</td>
//                         </tr>
//                       </table>
//                     </div>
//                   `
//                 )
//                 .join("")}

//               <p style="margin:30px 0 0; font-size:12px; color:#71717a; font-style:italic; text-align:center;">
//                 Please respond to this callback request as soon as possible.
//               </p>
//             </div>

//             <div style="padding:18px; background-color:${BRAND_GREY}; text-align:center; border-top:1px solid rgba(230,110,38,0.25);">
//               <p style="margin:0; font-size:10px; color:#ffffff;">
//                 Automated lead routing system for ${BRAND_NAME}.
//               </p>
//             </div>
//           </div>
//         </body>
//         </html>
//       `,
//     });

//     res.status(200).json({
//       success: true,
//       message: "Call back request sent successfully!",
//     });
//   } catch (error) {
//     console.error("Callback Email Error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Email sending failed",
//     });
//   }
// });

// // Server Initialization
// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`${BRAND_NAME} server running on port ${PORT}`);
// });

// export default app;

























// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import nodemailer from "nodemailer";

// dotenv.config();

// const app = express();
// const brandName = "Urban Shield Pest Control Services";
// const orange = "#FD670B";
// const cream = "#FFF4E7";
// const allowedOrigins = [
//   "http://localhost:5173",
//   "https://urbanshieldpestcontrol.uk",
//   "https://www.urbanshieldpestcontrol.uk",
//   process.env.FRONTEND_ORIGIN?.trim(),
// ].filter(Boolean);

// app.use(cors({ origin: allowedOrigins, credentials: true }));
// app.use(express.json());

// app.get("/", (req, res) => {
//   res.send(brandName + " backend server is running");
// });

// const htmlEntities = {
//   "&": "&amp;",
//   "<": "&lt;",
//   ">": "&gt;",
//   '"': "&quot;",
//   "'": "&#39;",
// };

// function escapeHtml(value) {
//   return value.replace(/[&<>"']/g, (character) => htmlEntities[character]);
// }

// function cleanText(value) {
//   return typeof value === "string" ? value.trim() : "";
// }

// function subjectText(value) {
//   return value.replace(/[\r\n]+/g, " ");
// }

// function renderEmail(heading, rows, message = "") {
//   const details = rows.map(([label, value]) => `
//     <tr>
//       <th scope="row" style="padding:12px 10px;text-align:left;vertical-align:top;border-bottom:1px solid #f0c8a6;">${escapeHtml(label)}</th>
//       <td style="padding:12px 10px;border-bottom:1px solid #f0c8a6;word-break:break-word;">${escapeHtml(value)}</td>
//     </tr>
//   `).join("");

//   const messageSection = message ? `
//     <h2 style="font-size:16px;margin:24px 0 8px;">Message</h2>
//     <p style="margin:0;line-height:1.6;word-break:break-word;">${escapeHtml(message).replace(/\r\n|\r|\n/g, "<br>")}</p>
//   ` : "";

//   return `<!doctype html>
// <html lang="en-GB">
//   <head>
//     <meta charset="utf-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1">
//     <title>${escapeHtml(heading)}</title>
//   </head>
//   <body style="margin:0;padding:24px 12px;background:${cream};color:#000;font-family:Arial,sans-serif;">
//     <div style="max-width:560px;margin:0 auto;background:#fffaf4;border:1px solid ${orange};">
//       <div style="background:${orange};padding:20px 24px;">
//         <p style="margin:0 0 6px;font-size:14px;font-weight:bold;">${brandName}</p>
//         <h1 style="margin:0;font-size:24px;line-height:1.2;">${escapeHtml(heading)}</h1>
//       </div>
//       <div style="padding:20px 24px 24px;">
//         <table style="width:100%;border-collapse:collapse;background:${cream};font-size:14px;">${details}</table>
//         ${messageSection}
//       </div>
//       <div style="padding:14px 24px;background:${cream};font-size:12px;">Website enquiry notification · London, United Kingdom</div>
//     </div>
//   </body>
// </html>`;
// }

// async function sendLead({ heading, subject, rows, message = "", replyTo }) {
//   const { EMAIL_USER, EMAIL_PASS, RECEIVER_EMAIL } = process.env;
//   const transporter = nodemailer.createTransport({
//     service: "gmail",
//     auth: { user: EMAIL_USER, pass: EMAIL_PASS },
//   });

//   await transporter.sendMail({
//     from: { name: brandName, address: EMAIL_USER },
//     to: RECEIVER_EMAIL,
//     ...(replyTo ? { replyTo: { address: replyTo } } : {}),
//     subject,
//     text: [heading, ...rows.map(([label, value]) => label + ": " + value), message].filter(Boolean).join("\n"),
//     html: renderEmail(heading, rows, message),
//   });
// }

// app.post("/api/contact", async (req, res) => {
//   const { name, email, phone, postcode, service, message } = req.body ?? {};
//   const lead = {
//     name: cleanText(name),
//     email: cleanText(email),
//     phone: cleanText(phone),
//     postcode: cleanText(postcode),
//     service: cleanText(service),
//     message: cleanText(message),
//   };

//   if (!lead.name || !lead.phone || !lead.postcode || !lead.message || !lead.email) {
//     return res.status(400).json({
//       success: false,
//       message: "Name, email, phone number, postcode and message are required",
//     });
//   }

//   try {
//     await sendLead({
//       heading: "New pest control enquiry",
//       subject: "[Urban Shield enquiry] " + subjectText(lead.service || "Contact form submission"),
//       replyTo: lead.email,
//       rows: [
//         ["Name", lead.name],
//         ["Email", lead.email],
//         ["Postcode", lead.postcode],
//         ["Phone number", lead.phone],
//         ["Requested service", lead.service || "Not selected"],
//       ],
//       message: lead.message,
//     });

//     return res.status(200).json({ success: true, message: "Message sent successfully" });
//   } catch (error) {
//     console.error("Contact email failed:", error.code || error.name);
//     return res.status(500).json({ success: false, message: "Email sending failed" });
//   }
// });

// app.post("/api/callback", async (req, res) => {
//   const { name, postcode, phone } = req.body ?? {};
//   const lead = { name: cleanText(name), postcode: cleanText(postcode), phone: cleanText(phone) };

//   if (!lead.name || !lead.postcode || !lead.phone) {
//     return res.status(400).json({
//       success: false,
//       message: "Name, postcode, and phone number are required for call back",
//     });
//   }

//   try {
//     await sendLead({
//       heading: "New callback request",
//       subject: "[Urban Shield callback] " + subjectText(lead.name),
//       rows: [
//         ["Name", lead.name],
//         ["Postcode", lead.postcode],
//         ["Phone number", lead.phone],
//       ],
//     });

//     return res.status(200).json({ success: true, message: "Call back request sent successfully!" });
//   } catch (error) {
//     console.error("Callback email failed:", error.code || error.name);
//     return res.status(500).json({ success: false, message: "Email sending failed" });
//   }
// });

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(brandName + " server running on port " + PORT);
// });

// export default app;






















// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import nodemailer from "nodemailer";

// dotenv.config();

// const app = express();
// const brandName = "Woodbury Pest Control";
// const brown = "#3D291D";
// const accent = "#89544E";
// const cream = "#FAF8F5";
// const allowedOrigins = [
//   "http://localhost:5173",
//   "https://woodburypestcontrol.uk",
//   "https://www.woodburypestcontrol.uk",
// ].filter(Boolean);

// app.use(cors({ origin: allowedOrigins, credentials: true }));
// app.use(express.json());

// app.get("/", (req, res) => {
//   res.send(brandName + " backend server is running");
// });

// const htmlEntities = {
//   "&": "&amp;",
//   "<": "&lt;",
//   ">": "&gt;",
//   '"': "&quot;",
//   "'": "&#39;",
// };

// function escapeHtml(value) {
//   return value.replace(/[&<>"']/g, (character) => htmlEntities[character]);
// }

// function cleanText(value) {
//   return typeof value === "string" ? value.trim() : "";
// }

// function subjectText(value) {
//   return value.replace(/[\r\n]+/g, " ");
// }

// function renderEmail(heading, rows, message = "") {
//   const details = rows.map(([label, value]) => `
//     <tr>
//       <th scope="row" style="padding:12px 10px;text-align:left;vertical-align:top;border-bottom:1px solid #E7D3CC;">${escapeHtml(label)}</th>
//       <td style="padding:12px 10px;border-bottom:1px solid #E7D3CC;word-break:break-word;">${escapeHtml(value)}</td>
//     </tr>
//   `).join("");

//   const messageSection = message ? `
//     <h2 style="font-size:16px;margin:24px 0 8px;">Message</h2>
//     <p style="margin:0;line-height:1.6;word-break:break-word;">${escapeHtml(message).replace(/\r\n|\r|\n/g, "<br>")}</p>
//   ` : "";

//   return `<!doctype html>
// <html lang="en-GB">
//   <head>
//     <meta charset="utf-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1">
//     <title>${escapeHtml(heading)}</title>
//   </head>
//   <body style="margin:0;padding:24px 12px;background:${cream};color:${brown};font-family:Arial,sans-serif;">
//     <div style="max-width:560px;margin:0 auto;background:#fff;border:1px solid ${accent};">
//       <div style="background:${brown};color:#fff;border-bottom:4px solid ${accent};padding:20px 24px;">
//         <p style="margin:0 0 6px;font-size:14px;font-weight:bold;">${brandName}</p>
//         <h1 style="margin:0;font-size:24px;line-height:1.2;">${escapeHtml(heading)}</h1>
//       </div>
//       <div style="padding:20px 24px 24px;">
//         <table style="width:100%;border-collapse:collapse;background:${cream};font-size:14px;">${details}</table>
//         ${messageSection}
//       </div>
//       <div style="padding:14px 24px;background:#DCEBEA;font-size:12px;">Website enquiry notification · Croydon, London</div>
//     </div>
//   </body>
// </html>`;
// }

// async function sendLead({ heading, subject, rows, message = "", replyTo }) {
//   const { EMAIL_USER, EMAIL_PASS, RECEIVER_EMAIL } = process.env;
//   const transporter = nodemailer.createTransport({
//     service: "gmail",
//     auth: { user: EMAIL_USER, pass: EMAIL_PASS },
//   });

//   await transporter.sendMail({
//     from: { name: brandName, address: EMAIL_USER },
//     to: RECEIVER_EMAIL,
//     ...(replyTo ? { replyTo: { address: replyTo } } : {}),
//     subject,
//     text: [heading, ...rows.map(([label, value]) => label + ": " + value), message].filter(Boolean).join("\n"),
//     html: renderEmail(heading, rows, message),
//   });
// }

// app.post("/api/contact", async (req, res) => {
//   const { name, email, phone, postcode, service, message } = req.body ?? {};
//   const lead = {
//     name: cleanText(name),
//     email: cleanText(email),
//     phone: cleanText(phone),
//     postcode: cleanText(postcode),
//     service: cleanText(service),
//     message: cleanText(message),
//   };

//   if (!lead.name || !lead.phone || !lead.postcode || !lead.message || !lead.email) {
//     return res.status(400).json({
//       success: false,
//       message: "Name, email, phone number, postcode and message are required",
//     });
//   }

//   try {
//     await sendLead({
//       heading: "New pest control enquiry",
//       subject: "[Woodbury enquiry] " + subjectText(lead.service || "Contact form submission"),
//       replyTo: lead.email,
//       rows: [
//         ["Name", lead.name],
//         ["Email", lead.email],
//         ["Postcode", lead.postcode],
//         ["Phone number", lead.phone],
//         ["Requested service", lead.service || "Not selected"],
//       ],
//       message: lead.message,
//     });

//     return res.status(200).json({ success: true, message: "Message sent successfully" });
//   } catch (error) {
//     console.error("Contact email failed:", error.code || error.name);
//     return res.status(500).json({ success: false, message: "Email sending failed" });
//   }
// });

// app.post("/api/callback", async (req, res) => {
//   const { name, postcode, phone } = req.body ?? {};
//   const lead = { name: cleanText(name), postcode: cleanText(postcode), phone: cleanText(phone) };

//   if (!lead.name || !lead.postcode || !lead.phone) {
//     return res.status(400).json({
//       success: false,
//       message: "Name, postcode, and phone number are required for call back",
//     });
//   }

//   try {
//     await sendLead({
//       heading: "New callback request",
//       subject: "[Woodbury callback] " + subjectText(lead.name),
//       rows: [
//         ["Name", lead.name],
//         ["Postcode", lead.postcode],
//         ["Phone number", lead.phone],
//       ],
//     });

//     return res.status(200).json({ success: true, message: "Call back request sent successfully!" });
//   } catch (error) {
//     console.error("Callback email failed:", error.code || error.name);
//     return res.status(500).json({ success: false, message: "Email sending failed" });
//   }
// });

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(brandName + " server running on port " + PORT);
// });

// export default app;




















import { randomInt } from "node:crypto";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

const app = express();
const brandName = "Woodbury Pest Control";
const brown = "#3D291D";
const accent = "#89544E";
const cream = "#FAF8F5";
const allowedOrigins = [
  "http://localhost:5173",
  "https://woodburypestcontrol.uk",
  "https://www.woodburypestcontrol.uk",
].filter(Boolean);

app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.send(brandName + " backend server is running");
});

const htmlEntities = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => htmlEntities[character]);
}

function cleanText(value) {
  return typeof value === "string" ? value.trim() : "";
}

function subjectText(value) {
  return value.replace(/[\r\n]+/g, " ");
}

function renderEmail(heading, rows, message = "") {
  const details = rows.map(([label, value]) => `
    <tr>
      <th scope="row" style="padding:12px 10px;text-align:left;vertical-align:top;border-bottom:1px solid #E7D3CC;">${escapeHtml(label)}</th>
      <td style="padding:12px 10px;border-bottom:1px solid #E7D3CC;word-break:break-word;">${escapeHtml(value)}</td>
    </tr>
  `).join("");

  const messageSection = message ? `
    <h2 style="font-size:16px;margin:24px 0 8px;">Message</h2>
    <p style="margin:0;line-height:1.6;word-break:break-word;">${escapeHtml(message).replace(/\r\n|\r|\n/g, "<br>")}</p>
  ` : "";

  return `<!doctype html>
<html lang="en-GB">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(heading)}</title>
  </head>
  <body style="margin:0;padding:24px 12px;background:${cream};color:${brown};font-family:Arial,sans-serif;">
    <div style="max-width:560px;margin:0 auto;background:#fff;border:1px solid ${accent};">
      <div style="background:${brown};color:#fff;border-bottom:4px solid ${accent};padding:20px 24px;">
        <p style="margin:0 0 6px;font-size:14px;font-weight:bold;">${brandName}</p>
        <h1 style="margin:0;font-size:24px;line-height:1.2;">${escapeHtml(heading)}</h1>
      </div>
      <div style="padding:20px 24px 24px;">
        <table style="width:100%;border-collapse:collapse;background:${cream};font-size:14px;">${details}</table>
        ${messageSection}
      </div>
      <div style="padding:14px 24px;background:#DCEBEA;font-size:12px;">Website enquiry notification · Croydon, London</div>
    </div>
  </body>
</html>`;
}

async function sendLead({ heading, subject, rows, message = "", replyTo }) {
  const { EMAIL_USER, EMAIL_PASS, RECEIVER_EMAIL } = process.env;
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: EMAIL_USER, pass: EMAIL_PASS },
  });

  await transporter.sendMail({
    from: { name: brandName, address: EMAIL_USER },
    to: RECEIVER_EMAIL,
    ...(replyTo ? { replyTo: { address: replyTo } } : {}),
    subject,
    text: [heading, ...rows.map(([label, value]) => label + ": " + value), message].filter(Boolean).join("\n"),
    html: renderEmail(heading, rows, message),
  });
}

app.post("/api/contact", async (req, res) => {
  const { name, email, phone, postcode, service, message } = req.body ?? {};
  const lead = {
    name: cleanText(name),
    email: cleanText(email),
    phone: cleanText(phone),
    postcode: cleanText(postcode),
    service: cleanText(service),
    message: cleanText(message),
  };

  if (!lead.name || !lead.phone || !lead.postcode || !lead.message || !lead.email) {
    return res.status(400).json({
      success: false,
      message: "Name, email, phone number, postcode and message are required",
    });
  }

  try {
    const reference = randomInt(1_000_000_000_000, 10_000_000_000_000);
    await sendLead({
      heading: "New pest control enquiry",
      subject: "[Woodbury enquiry] " + subjectText(lead.service || "Contact form submission") + " | #" + reference,
      replyTo: lead.email,
      rows: [
        ["Name", lead.name],
        ["Email", lead.email],
        ["Postcode", lead.postcode],
        ["Phone number", lead.phone],
        ["Requested service", lead.service || "Not selected"],
      ],
      message: lead.message,
    });

    return res.status(200).json({ success: true, message: "Message sent successfully" });
  } catch (error) {
    console.error("Contact email failed:", error.code || error.name);
    return res.status(500).json({ success: false, message: "Email sending failed" });
  }
});

app.post("/api/callback", async (req, res) => {
  const { name, postcode, phone } = req.body ?? {};
  const lead = { name: cleanText(name), postcode: cleanText(postcode), phone: cleanText(phone) };

  if (!lead.name || !lead.postcode || !lead.phone) {
    return res.status(400).json({
      success: false,
      message: "Name, postcode, and phone number are required for call back",
    });
  }

  try {
    const reference = randomInt(1_000_000_000_000, 10_000_000_000_000);
    await sendLead({
      heading: "New callback request",
      subject: "[Woodbury callback] " + subjectText(lead.name) + " | #" + reference,
      rows: [
        ["Name", lead.name],
        ["Postcode", lead.postcode],
        ["Phone number", lead.phone],
      ],
    });

    return res.status(200).json({ success: true, message: "Call back request sent successfully!" });
  } catch (error) {
    console.error("Callback email failed:", error.code || error.name);
    return res.status(500).json({ success: false, message: "Email sending failed" });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(brandName + " server running on port " + PORT);
});

export default app;