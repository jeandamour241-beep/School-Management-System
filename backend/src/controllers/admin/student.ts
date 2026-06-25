import type { Request, Response } from "express";
import { prisma } from "../../config/prismaConfig.js";
import bcrypt from "bcrypt";

export const createStudent = async (req: Request, res: Response) => {
  const { name, reg_id, classId, age, sex, password } = req.body;

  if (!name || !reg_id || !classId || !age || !sex || !password) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  try {
    const studentExists = await prisma.user.findUnique({
        where: {
          reg_id,
        },
      });

      if (studentExists) {
        return res.json({success: false, message: 'Student exist'});
      }
    const newStudent = await prisma.$transaction(async (tx) => {
      let ageNum = Number(age)

      const hashPass = await bcrypt.hash(password, 10);

      const user = await tx.user.create({
        data: {
          reg_id,
          role: "STUDENT",
          password: hashPass,
        },
      });

      const student = await tx.student.create({
        data: {
          name,
          userId: user.id,
          classId,
          age: ageNum,
          sex,
        },
      });

      return student;
    });

    return res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: newStudent,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getStudent = async (req: Request, res: Response) => {
  try {
    const students = await prisma.student.findMany({
      include: {
          user: {
            select: {
              reg_id: true,
            },
          },
          class: {
            select: {
              name: true,
              group: true,
            },
          }
      },
      
    });

    return res.json({
      success: true,

      students,
    });
  } catch (error: any) {
    return res.json({
      success: false,

      message: error.message,
    });
  }
};

export const updateStudent = async (req: Request, res: Response) => {
  const { id } = req.params;

  const { name, age, sex, reg_id } = req.body;

  try {
    const student = await prisma.student.findUnique({
      where: { id: id as string },
      include: { user: true },
    });

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    const updated = await prisma.$transaction(async (tx) => {

      let ageNum = Number(age)

      await tx.user.update({
        where: {
          id: student.userId,
        },

        data: {
          reg_id: reg_id || student.user.reg_id,

        },
      });

      const updatedStudent = await tx.student.update({
        where: { id: id as string },

        data: {
          name: name || student.name,

          age: ageNum || student.age,

          sex: sex || student.sex,
        },
      });

      return updatedStudent;
    });

    return res.json({
      success: true,

      message: "Student updated",

      data: updated,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,

      message: error.message,
    });
  }
};

export const deleteStudent = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const student = await prisma.student.findUnique({
      where: { id: id as string },
    });

    if (!student) {
      return res.status(404).json({
        success: false,

        message: "Student not found",
      });
    }

    await prisma.$transaction(async (tx) => {
      await tx.student.delete({
        where: {
          id: id as string,
        },
      });

      await tx.user.delete({
        where: {
          id: student.userId,
        },
      });
    });

    return res.json({
      success: true,

      message: "Student deleted",
    });
  } catch (error: any) {
    return res.json({
      success: false,

      message: error.message,
    });
  }
};
