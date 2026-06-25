import type { Request, Response } from "express";
import { prisma } from "../../config/prismaConfig.js";
import bcrypt from "bcrypt";

export const createTeacher = async (req: Request, res: Response) => {
  const { name, reg_id, age, sex, password } = req.body;

  if (!name || !reg_id || !age || !sex || !password) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  try {
    const parseAge = Number(age);
    const newTeacher = await prisma.$transaction(async (tx) => {
      const teacherExists = await tx.user.findUnique({
        where: {
          reg_id,
        },
      });

      if (teacherExists) {
        throw new Error("Teacher with this registration ID already exists");
      }

      const hashPass = await bcrypt.hash(password, 10);

      const user = await tx.user.create({
        data: {
          reg_id,
          role: "TEACHER",
          password: hashPass,
        },
      });

      const teacher = await tx.teacher.create({
        data: {
          name,
          userId: user.id,
          age: parseAge,
          sex,
        },
      });

      return teacher;
    });

    return res.status(201).json({
      success: true,
      message: "Teacher created successfully",
      data: newTeacher,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getTeachers = async (req: Request, res: Response) => {
  try {
    const teachers = await prisma.teacher.findMany({
      include: {
        user: {
          select: {
            reg_id: true,
          },
        },
      },
    });

    return res.json({
      success: true,

      teachers,
    });
  } catch (error: any) {
    return res.json({
      success: false,

      message: error.message,
    });
  }
};

export const updateTeacher = async (req: Request, res: Response) => {
  const { id } = req.params;

  const { name, age, sex, reg_id } = req.body;

  try {
    const teacher = await prisma.teacher.findUnique({
      where: { id: id as string },
      include: { user: true },
    });

    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: "Teacher not found",
      });
    }

    const updated = await prisma.$transaction(async (tx) => {

      let ageNum = Number(age)

      await tx.user.update({
        where: {
          id: teacher.userId,
        },

        data: {
          reg_id: reg_id || teacher.user.reg_id,

        },
      });

      const updatedTeacher = await tx.teacher.update({
        where: { id: id as string },

        data: {
          name: name || teacher.name,

          age: ageNum || teacher.age,

          sex: sex || teacher.sex,
        },
      });

      return updatedTeacher;
    });

    return res.json({
      success: true,

      message: "Teacher updated",

      data: updated,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,

      message: error.message,
    });
  }
};

export const deleteTeacher = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const teacher = await prisma.teacher.findUnique({
      where: { id: id as string },
    });

    if (!teacher) {
      return res.status(404).json({
        success: false,

        message: "Teacher not found",
      });
    }

    await prisma.$transaction(async (tx) => {
      await tx.teacher.delete({
        where: {
          id: id as string,
        },
      });

      await tx.user.delete({
        where: {
          id: teacher.userId,
        },
      });
    });

    return res.json({
      success: true,

      message: "Teacher deleted",
    });
  } catch (error: any) {
    return res.json({
      success: false,

      message: error.message,
    });
  }
};
