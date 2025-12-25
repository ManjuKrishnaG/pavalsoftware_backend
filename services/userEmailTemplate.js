const userEmailTemplate = (applicant) => {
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
          .footer a {
            color: white;
            text-decoration: none;
            display: flex;
            align-items: center;
            gap: 10px;
            margin: 10px 0;
            font-size: 18px;
          }
          .footer a:hover {
            color: #ffcc00;
          }
          .social-icons {
            display: flex;
            justify-content: center;
            gap: 30px;
            margin-top: 20px;
            flex-wrap: wrap;
          }
          .icon {
            width: 30px;
            height: 30px;
          }
          .icon-text {
            display: flex;
            align-items: center;
            gap: 8px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <img src="https://www.pavalsoftware.com/assets/images/header/mainLogo1.png" alt="Poval Soft Logo" width="150">
  
          <h2>Hi ${applicant.first_name},</h2>
          <p>Thank you for your proposal request. A Poval Soft representative will contact you within 24 hours with a customized solution.</p>
          
          <div class="footer">
            <h3>Ready to shine? Let's begin your success story!</h3>
            <p><strong>Best Regards,</strong><br>The Poval Soft Team</p>
  <div className="footer-social-icons">
              <a href="https://facebook.com">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="https://instagram.com">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://linkedin.com">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="https://youtube.com">
                <i className="fab fa-youtube"></i>
              </a>
              <a href="https://twitter.com">
                <i className="fab fa-x-twitter"></i>
              </a>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;
};

module.exports = {userEmailTemplate}





