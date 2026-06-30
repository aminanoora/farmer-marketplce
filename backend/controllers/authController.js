import bcrypt from "bcrypt";
import {
    findUserByEmail,
    createUser
} from "../models/userModel.js";

export async function consumerSignup(req, res) {

    try {

        const { full_name, email, password,phone } = req.body;

        const existingUser = await findUserByEmail(email);

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await createUser(
            full_name,
            email,
            hashedPassword,
            phone,
            "consumer"
        );

        return res.status(201).json({
            success: true,
            message: "Consumer registered successfully",
            user
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }

}