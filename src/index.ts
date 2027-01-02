import express, { Request, Response } from "express";
import bodyParser from 'body-parser'
import cookieParser from 'cookie-parser'
import ServerConfig from "./config/server.config";

import apiRouter from "./routes";

const app = express()

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}))
app.use(cookieParser());

app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "CRM Backend Running Successfully"
  });
});

app.use('/api',apiRouter)


app.listen(ServerConfig.PORT || 5001, async()=> {
    console.log(`Server running on http://localhost:${ServerConfig.PORT}`);
})