import express, { Request, Response } from "express";

import ServerConfig from "./config/server.config";

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
  
const app = express()

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "CRM Backend Running Successfully"
  });
});



app.listen(ServerConfig.PORT || 5001, async()=> {
    console.log(`Server running on http://localhost:${ServerConfig.PORT}`);
    const user = await prisma.user.create({
      data: {
        name: 'Rich',
        email: 'hello@prisma.com',
        password: '1234'
      }
    })

    console.log(user)
})