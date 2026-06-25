import type { Request, Response } from "express";
import { prisma } from "../../config/prismaConfig.js";

export const createClass = async (req: Request, res: Response) => {
  const { name, group } = req.body;

  if (!name || !group) {
    return res.status(400).json({
      success: false,
      message: "Name and group are required",
    });
  }

  try {
    const newClass = await prisma.$transaction(async (tx) => {
      // Check if class already exists
      const existingClass = await tx.class.findUnique({
        where: {
          name_group: {
            name,
            group,
          },
        },
      });

      // CONDITION
      if (existingClass) {
        throw new Error("Class already exists");
      }

      // Create class
      const createdClass = await tx.class.create({
        data: {
          name,
          group,
        },
      });

      return createdClass;
    });

    // COMMIT success
    return res.status(201).json({
      success: true,
      message: "Class created successfully",
      data: newClass,
    });
  } catch (error: any) {
    // ROLLBACK happens automatically
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getClass = async (req: Request, res: Response) => {
  try {
    
    const classes = await prisma.class.findMany();

    return res.json({success: true, classes});

  } catch (error: any) {
    return res.json({success: false, message: error.message})
  }
}

export const deleteClass = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const classe = await prisma.class.findUnique({
      where: { id: id as string },
    });

    if (!classe) {
      return res.status(404).json({
        success: false,

        message: "class not found",
      });
    }

    await prisma.$transaction(async (tx) => {
      await tx.class.delete({
        where: {
          id: id as string,
        },
      });
    });

    return res.json({
      success: true,

      message: "Class deleted",
    });
  } catch (error: any) {
    return res.json({
      success: false,

      message: error.message,
    });
  }
};

export const updateClass = async (req: Request, res: Response) => {
  const { id } = req.params;

  const { name, group } = req.body;

  try {
    const classe = await prisma.class.findUnique({
      where: { id: id as string },
    });

    if (!classe) {
      return res.status(404).json({
        success: false,
        message: "Class not found",
      });
    }

    const updated = await prisma.$transaction(async (tx) => {

      const updatedClasse = await tx.class.update({
        where: { id: id as string },

        data: {
          name: name || classe.name,

          group: group || classe.group,
        },
      });

      return updatedClasse;
    });

    return res.json({
      success: true,

      message: "Class updated",

      data: updated,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,

      message: error.message,
    });
  }
};