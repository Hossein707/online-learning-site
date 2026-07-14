const multer = require("multer");
const path = require('path')

const storage = (imageDir) => multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, `public/images/${imageDir}`)
        
    },
    filename: (req, file, cb) => {
        cb(null, file.fieldname + "_" + Date.now() + path.extname(file.originalname))

    }
})

const upload = (imageDir) => multer({
    storage: storage(imageDir)
})

module.exports = upload;


const videoStorage = () => multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, `public/videoes`)
        console.log("its here")
    },
    filename: (req, file, cb) => {

      
        cb(null, file.fieldname + "_" + Date.now() + path.extname(file.originalname))

    }
})

const videoUpload = () => multer({
    storage: videoStorage()
})

module.exports = videoUpload;
