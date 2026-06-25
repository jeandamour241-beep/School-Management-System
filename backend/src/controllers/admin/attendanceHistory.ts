import type { Request, Response } from "express";
import { prisma } from "../../config/prismaConfig.js";

export const getAttendanceClasses = async (req: Request, res: Response) => {
  try {
    const classes = await prisma.class.findMany({
      where: {
        attendances: {
          some: {},
        },
      },

      include: {
        _count: {
          select: {
            attendances: true,
          },
        },
      },

      orderBy: {
        name: "asc",
      },
    });

    return res.json({
      success: true,
      classes,
    });
  } catch {
    return res.status(500).json({
      success: false,
    });
  }
};

export const getClassTeachersAttendance = async (
  req: Request,
  res: Response,
) => {
  try {
    const { classId } = req.params;

    const teachers = await prisma.teacher.findMany({
      where: {
        attendances: {
          some: {
            classId: classId as string,
          },
        },
      },

      include: {
        _count: {
          select: {
            attendances: {
              where: {
                classId: classId as string,
              },
            },
          },
        },
      },

      orderBy: {
        name: "asc",
      },
    });

    return res.json({
      success: true,
      teachers,
    });
  } catch {
    return res.status(500).json({
      success: false,
    });
  }
};

export const getAttendanceByTeacher = async (req: Request, res: Response) => {
  try {
    const { classId, teacherId } = req.params;

    const attendances = await prisma.attendance.findMany({
      where: {
        classId: classId as string,
        teacherId: teacherId as string,
      },

      include: {
        attendanceRecords: {
          include: {
            student: true,
          },
        },
      },

      orderBy: {
        date: "desc",
      },
    });

    return res.json({
      success: true,
      attendances,
    });
  } catch {
    return res.status(500).json({
      success: false,
    });
  }
};

export const getSingleAttendance = async (req: Request, res: Response) => {
  try {
    const { attendanceId } = req.params;

    const attendance = await prisma.attendance.findUnique({
      where: {
        id: attendanceId as string,
      },

      include: {
        class: true,

        teacher: true,

        attendanceRecords: {
          include: {
            student: true,
          },
        },
      },
    });

    if (!attendance) {
      return res.status(404).json({
        success: false,
      });
    }

    return res.json({
      success: true,
      attendance,
    });
  } catch {
    return res.status(500).json({
      success: false,
    });
  }
};
