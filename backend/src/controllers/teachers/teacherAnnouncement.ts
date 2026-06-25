import type { Request, Response } from "express";
import { prisma } from "../../config/prismaConfig.js";

export const getTeacherAnnouncements = async (req: Request, res: Response) => {
  try {
    const announcements = await prisma.announcement.findMany({
      where: {
        isActive: true,

        targetType: "TEACHERS",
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
