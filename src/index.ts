import express, { Request, Response } from "express";

import ServerConfig from "./config/server.config";

const app = express()

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "CRM Backend Running Successfully"
  });
});



app.listen(ServerConfig.PORT || 5001, ()=> {
    console.log(`Server running on http://localhost:${ServerConfig.PORT}`);
})