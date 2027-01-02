import { Request, Response } from "express";
import UserService from "../services/user.service";
import UserRepository from "../repositories/user.repository";



const userService: UserService = new UserService(new UserRepository());

const getUser = async(req: Request,res: Response) => {
    try {
        const response = await userService.get(req.params.id as string);
        return res.status(200).json({
            message: "Successfully fetched the user",
            data: response,
            err: {},
            success: true
        })
    } catch(error){
        return res.status(500).json({
            message: "Something went wrong",
            data: {},
            err: error,
            success: false
        })
    }
}

export default {
    getUser
}