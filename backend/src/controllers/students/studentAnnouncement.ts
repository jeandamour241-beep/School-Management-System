import type { Request, Response } from "express";
import { prisma } from "../../config/prismaConfig.js";

export const getStudentAnnouncements = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;

    const student = await prisma.student.findUnique({
      where: {
        userId,
      },
    });

    if (!student) {
      return res.status(404).json({
        success: false,
      });
    }

    const announcements = await prisma.announcement.findMany({
      where: {
        isActive: true,

        OR: [
          {
            targetType: "ALL_CLASSES",
          },

          {
            targetType: "CLASS",

            classId: student.classId,
          },
        ],
      },

      include: {
        class: true,
      },

      orderBy: {
        createdAt: "desc",
      },
    });

    return res.json({
      success: true,
      announcements,
    });
  } catch {
    return res.status(500).json({
      success: false,
    });
  }
};
