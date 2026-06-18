import express from "express";
import bodyParser from "body-parser";
import database from "./config/database.js";
import StudentRouter from "./routes/StudentRoutes.js";

const port = 8083;
const app = express();

app.use(bodyParser.urlencoded());
app.use('/',StudentRouter)


app.listen(port,(error)=>{
    if(!error)
    {
        console.log("Server Connected...")
    }
}
)