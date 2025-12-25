const adminEmailTemplate = (applicant) => {
  console.log(applicant,"applicant");
  
  return `
      <html>
      <head>
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
          }
          .container {
            padding: 20px;
            max-width: 600px; 
            margin: 0 auto;
            border: 1px solid #ccc;
            border-radius: 8px;
          }
          h2 {
            color: #575757;
          }
          p {
            margin: 10px 0;
          }
          .footer {
            margin-top: 20px;
            background: #575757;
            color: white;
            padding: 20px;
            text-align: center;
          }
          .phone {
            font-weight: bold;
            color: #007BFF; /* Highlight phone number */
          }
          .message {
            white-space: pre-wrap;  /* Preserve line breaks in the message */
            background: #f4f4f4;
            padding: 10px;
            border-left: 4px solid #575757;
            margin: 15px 0;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h2>New Message from Poval Website</h2>
          
          <p><strong>Customer Details:</strong></p>
          <p><strong>Name:</strong> ${applicant.first_name}</p>
          <p><strong>Email:</strong> ${applicant.email}</p>
          <p><strong>Phone:</strong> <span class="phone">${applicant.contact_number}</span></p>


          <p><strong>Message:</strong></p>
          <div class="message">${applicant.content}</div>
          
          <div class="footer">
            <p>📌 <strong>Please review and prepare an initial proposal as per our quick response protocol.</strong></p>
          </div>
        </div>
      </body>
      </html>
    `;
};

module.exports = {adminEmailTemplate}





