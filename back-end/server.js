const path = require("path");

const express = require("express");
const bodyParser = require("body-parser");

const mongoose = require('mongoose')
const cors = require('cors')

const userRoutes = require("./routes/user");
const courseRoutes = require("./routes/course");
const articleRoutes = require("./routes/article");
const masterRoutes = require("./routes/master");
const categorieRoutes = require("./routes/categorie");
// const commentRoutes = require("./routes/comment");

// const { setHeaders } = require("./middlewares/headers");
// const { errorHandler } = require("./middlewares/errors");

const app = express();

//──── Server Port
const port = process.env.PORT || 4000;

//──── Static Folder
// app.use("/images", express.static(path.join(__dirname, "public", "images")));

//──── Middlewares
app.use(bodyParser.urlencoded({ extended: true }));
// app.use(setHeaders);

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'))

//──── Routes
app.use(userRoutes);
app.use(courseRoutes);
app.use(articleRoutes);
app.use(masterRoutes);
app.use(categorieRoutes);
// app.use(commentRoutes);

//──── Error Handler Middleware
// app.use(errorHandler);

//──── Connecting To Database
// connectToDB()
//     .then(result => {
//         console.log(`Connected To Database`);
//         app.listen(port, () => {
//             console.log(`Server running on port ${port}`);
//         });
//     })
//     .catch(err => {
//         console.log(err);
//     });


//used for local mongoDB
mongoose.connect('mongodb://127.0.0.1:27017/khodamooz-db')
    .then(console.log("connect"))
    .catch(console.log("error"))

app.listen(4000, () => {
    console.log("server is running...")
})