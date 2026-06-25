import type { Request, Response } from "express";
import { prisma } from "../../config/prismaConfig.js";

export const createAnnouncement = async (req: Request, res: Response) => {
  try {
    const { title, message, targetType, classId } = req.body;

    const userId = (req as any).user.id;

    if (!title || !message) {
      return res.status(400).json({
        success: false,
        message: "Title and message required",
      });
    }

    if (targetType === "CLASS" && !classId) {
      return res.status(400).json({
        success: false,
        message: "Class required",
      });
    }

    const announcement = await prisma.announcement.create({
      data: {
        title,
        message,
        targetType,
        classId: targetType === "CLASS" ? classId : null,
        createdBy: userId,
      },
    });

    return res.status(201).json({
      success: true,
      announcement,
    });
  } catch {
    return res.status(500).json({
      success: false,
    });
  }
};

export const getAllAnnouncements = async (req: Request, res: Response) => {
  try {
    const announcements = await prisma.announcement.findMany({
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

export const toggleAnnouncement = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const announcement = await prisma.announcement.findUnique({
      where: { id: id as string },
    });

    if (!announcement) {
      return res.status(404).json({
        success: false,
      });
    }

    const updated = await prisma.announcement.update({
      where: { id: id as string },

      data: {
        isActive: !announcement.isActive,
      },
    });

    return res.json({
      success: true,
      announcement: updated,
    });
  } catch {
    return res.status(500).json({
      success: false,
    });
  }
};
