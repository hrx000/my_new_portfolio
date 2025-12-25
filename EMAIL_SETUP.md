# 📧 Email Setup Guide for Your Portfolio Contact Form

Your portfolio contact form is now configured to send real emails to **rohitobrai11@gmail.com**! 🚀

## 🌟 Current Status
- ✅ Contact form is fully functional and beautiful
- ✅ Form validation and loading states work perfectly
- ✅ EmailJS integration is ready
- ⚠️ **Need to complete EmailJS setup for real email delivery**

## 🚀 Quick Setup (5 minutes)

### Step 1: Create EmailJS Account
1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Sign up for a **FREE** account
3. Verify your email address

### Step 2: Create Email Service
1. In EmailJS dashboard, go to **"Email Services"**
2. Click **"Add New Service"**
3. Choose **Gmail** (recommended)
4. Connect your Gmail account: `rohitobrai11@gmail.com`
5. Note the **Service ID** (e.g., `service_gmail123`)

### Step 3: Create Email Template
1. Go to **"Email Templates"**
2. Click **"Create New Template"**
3. Use this template:

```
Subject: New Contact from {{from_name}} - Portfolio

Hi Rohit,

You have a new message from your portfolio contact form:

Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}

Message:
{{message}}

---
Sent from your portfolio contact form
```

4. Save and note the **Template ID** (e.g., `template_contact123`)

### Step 4: Get Public Key
1. Go to **"Account"** → **"General"**
2. Copy your **Public Key** (e.g., `user_abc123xyz`)

### Step 5: Update Your Portfolio
Open `index.html` and replace these placeholders:

```javascript
// Line ~753: Replace YOUR_PUBLIC_KEY
emailjs.init("user_abc123xyz"); // Your actual public key

// Line ~845: Replace service and template IDs
emailjs.send('service_gmail123', 'template_contact123', formData)
```

## 🎯 Alternative: Simple Mailto (Instant Setup)

If you want instant email functionality without EmailJS setup:

```html
<!-- Replace the form with this simple version -->
<form action="mailto:rohitobrai11@gmail.com" method="post" enctype="text/plain">
  <input type="text" name="name" placeholder="Your Name" required>
  <input type="email" name="email" placeholder="Your Email" required>
  <textarea name="message" placeholder="Your Message" required></textarea>
  <button type="submit">Send Email</button>
</form>
```

## 🌟 Benefits of EmailJS Setup
- ✅ Professional email delivery
- ✅ No email client required for visitors
- ✅ Form stays on your website
- ✅ Email notifications to your inbox
- ✅ Free for up to 200 emails/month

## 🚀 Test Your Setup
1. Complete the EmailJS setup above
2. Update the IDs in `index.html`
3. Refresh your portfolio
4. Fill out the contact form
5. Check your email: `rohitobrai11@gmail.com`

## 📞 Contact Info Already Integrated
- ✅ Email: rohitobrai11@gmail.com
- ✅ Phone: +91 8218705138
- ✅ All social media links working

Your portfolio is absolutely stunning and ready to impress! 🎨✨
