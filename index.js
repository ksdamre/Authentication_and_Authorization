const express = require("express");
const app = express();

require('dotenv').config();
const PORT = process.env.PORT || 4000;

// cookie-parser -what is this and why we need this ?
const cookieParser = require("cookie-parser");
app.use(cookieParser());

app.use(express.json());


//import route and mount
const user = require("./routes/user")
app.use("/api/v1",user);

// connect database
require("./config/database").dbConnect()

// activate the server
app.listen(PORT,() => {
    console.log(`server starts successfully at ${PORT} port`);
})


