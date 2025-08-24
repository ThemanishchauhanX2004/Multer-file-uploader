import express from "express"
import cors from "cors"
import multer from "multer"
import dotenv from "dotenv"
import fs from "fs"
import cloudinary from "./config/cloudinary.js"

dotenv.config()
const app = express()
app.use(cors())
let port = process.env.PORT

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/")
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + file.originalname)
  }
})

const uploading = multer({ storage: storage })

app.post("/upload", uploading.single("myImage"), async (req, res) => {
  try {
    let result = await cloudinary.uploader.upload(req.file.path)
    console.log(result.secure_url)

    
    fs.unlinkSync(req.file.path)

    return res.json({
      success: true,
      url: result.secure_url,
      message: "file uploaded successfully"
    })

  } catch (error) {
    console.error(error)
    return res.status(500).json({
      success: false,
      message: "file not found or upload failed"
    })
  }
})

app.listen(port, () => {
  console.log("Start")
})
