const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Gmail transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "trinayn29@gmail.com",
    pass: "uvuk foya pbll lcgr" // not your gmail password
  }
});

// API to send order email
app.post("/send-order", async (req, res) => {
  const { email, name, address, items, total } = req.body;

  const itemList = items.map(i => `${i.name} x ${i.qty}`).join("\n");

  const mailOptions = {
    from: "trinayn29@gmail.com",
    to: "trinayn29@gmail.com",
    subject: "New Order Received",
    text: `
New Order!

Customer: ${name}
Email: ${email}
Address: ${address}

Items:
${itemList}

Total: ₹${total}
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    res.send({ success: true });
  } catch (err) {
    console.log(err);
    res.status(500).send({ success: false });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));