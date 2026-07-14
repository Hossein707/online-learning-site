const multer = require("multer");
const path = require('path')

const videoStorage = () => multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, `public/videoes`)
        console.log("its here")
    },
    filename: (req, file, cb) => {

      
        cb(null, file.fieldname + "_" + Date.now() + path.extname(file.originalname))

    }
})

const videoUploader= () => multer({
    storage: videoStorage()
})

module.exports = videoUploader;