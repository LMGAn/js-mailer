import fs from "fs";
import yaml from "js-yaml";
import nodemailer from "nodemailer";

import http from "http";
import url from "url";

const config = yaml.load(fs.readFileSync("./mail.yaml", "utf8"));

const transporter = nodemailer.createTransport({
  service: "qq",
  host: "smtp.qq.com",
  port: 465,
  secure: true,
  auth: {
    user: config.user,
    pass: config.pass,
  },
});

http
  .createServer(( req, res ) => {
    const { pathname } = url.parse(req.url);
    if (pathname === "/send-email" && req.method === "POST") {
      let data = "";
      req.on("data", chunk => {
        data += chunk;
      });
      req.on("end", () => {
        console.log(data)
        const { to, subject, text } = JSON.parse(data);
        transporter.sendMail({
          from: config.user,
          to,
          subject,
          text,
        });
        res.end('ok')
      });
    }
  })
  .listen(3000, () => {
    console.log("Server running at http://localhost:3000/");
  });
