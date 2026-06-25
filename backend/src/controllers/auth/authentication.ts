import jwt from "jsonwebtoken";
import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import { prisma } from "../../config/prismaConfig.js";
import "dotenv/config";

export const login = async (
  req: Request,
  res: Response
) => {
  const { reg_id, password, role } = req.body;

  if (!reg_id || !password) {
    return res.status(400).json({
      success: false,
      message: "Reg ID and password are required",
    });
  }

  try {
    // find user
    const user = await prisma.user.findUnique({
      where: {
        reg_id,
      },
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid reg ID",
      });
    }

    // compare password
    const match = await bcrypt.compare(
      password,
      user.password
    );

    if (!match) {
      return res.status(401).json({
        success: false,
        message: "Invalid password",
      });
    }

    if (user.role !== role) {
      return res.status(403).json({
        success:false,
        message:
          "Please select correct account type"
      });
    }

    // generate token
    const token = jwt.sign(
      {
        id: user.id,
        reg_id: user.reg_id,
        role: user.role,
      },
      process.env.JWT_SECRET as string,
      {
        expiresIn: "7d",
      }
    );

    // save cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      role: user.role,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};