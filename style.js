import express from 'express'
import mongoose from 'mongoose'
import multer from 'multer';
import path from 'path'
import { v2 as cloudinary } from "cloudinary";

 cloudinary.config({ 
        cloud_name: 'xvaje3qh', 
        api_key: '323118188358487', 
        api_secret: 'WvEtPzQ3miFQsQ-8e0gECH79YRA' 
    });
const app = express()

mongoose.connect('mongodb+srv://ibrahim1shah01_db_user:wauFp7lnvjs7Wybk@nodejs.jdbrj5y.mongodb.net/',{
    dbName:"NodeJs_Mastery_Course"
}).then(()=>console.log("Mongodb Connected")).catch(err=>console.log(err))

app.get("/", (req, res) => {
  res.render("index.ejs", { url: null });
});

const storage = multer.diskStorage({
  destination: "./public/uploads",
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix);
  },
});

const upload = multer({ storage: storage })

const imageScheme = new mongoose.Schema({
filename:String,
public_id:String,
imgUrl:String
})

const File = mongoose.model('cloudinary',imageScheme)

app.post('/upload', upload.single('file'), async (req, res) => {
    const file = req.file.path
  // req.file is the `avatar` file
  // req.body will hold the text fields, if there were any
    const cloudinaryRes = await cloudinary.uploader.upload(file, {
    folder: "NodeJS_Mastery_Course",

//save to databese

  });

  const db = await File.create({
    filename: file.originalname,
    public_id: cloudinaryRes.public_id,
    imgUrl: cloudinaryRes.secure_url,
  })

  res.render("index.ejs", { url: cloudinaryRes.secure_url });

})

const port = 3000;
app.listen(port,()=>{console.log(`u r runing on a ${port}`)})