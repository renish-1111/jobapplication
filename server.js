const express = require("express")
const path = require("path")
const expressLayouts = require("express-ejs-layouts")
const bodyParser = require("body-parser");
const formRouter = require("./routes/form.route")


const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(expressLayouts);
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: false })); 
app.use(express.json())
app.use(express.static("public"));

app.use((req, res, next) => {
    console.log("some");
    next()
})

app.get("/", (req, res) => {
    res.render("index", {
        layout: 'base',
        title: 'Home Page'
    });
})

app.use("/form", formRouter);

app.listen(8080, () => {
    console.log("Server running on port 8080");
});