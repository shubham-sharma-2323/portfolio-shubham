const express = require("express");
const path = require("path");
const PORT = process.env.PORT || 3000;

const app = express();

const homeRouter = require("./routes/home");
const resumeRouter = require("./routes/resume");

app.set("view engine", "ejs");
app.set('views', path.resolve("./views"));
app.use(express.static(path.join(__dirname, 'public')));

app.use("/", homeRouter);
app.use("/interactive-resume", resumeRouter);

app.listen(PORT, () => { return console.log("Server Started on http://localhost:" + PORT); });
