import type { Request, Response } from "express";
import { prisma } from "../../config/prismaConfig.js";

export const createAttendance = async (req: Request, res: Response) => {
  try {
    const { classId, records } = req.body;

    const userId = (req as any).user.id;

    if ( !records || records.length === 0) {
      return res.json({success: false, message: "Attendance records cannot be empty" });
    }

    const teacher = await prisma.teacher.findUnique({
      where: {
        userId,
      },
    });

    if (!teacher) {
      return res.json({ success: false, message: "Teacher not found" });
    }

    const today = new Date();

    const startOfDay = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
    );

    const endOfDay = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
      23,
      59,
      59,
    );

    const alreadyExists = await prisma.attendance.findFirst({
      where: {
        classId,
        teacherId: teacher.id as string,
        date: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
    });

    if (alreadyExists) {
      return res.status(400).json({
        success: false,
        message: "This class attendance already taken today",
      });
    }

    const attendance = await prisma.attendance.create({
      data: {
        classId,

        teacherId: teacher?.id,

        attendanceRecords: {
          create: records.map(
            (record: { studentId: string; status: string; note?: string }) => ({
              studentId: record.studentId,

              status: record.status as any,

              note: record.note,
            }),
          ),
        },
      },

      include: {
        attendanceRecords: true,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Attendance created successfully",
      attendance,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getStudentsForAttendance = async (req: Request, res: Response) => {
  try {
    const { classId } = req.params;

    const students = await prisma.student.findMany({
      where: {
        classId: classId as string,
      },

      orderBy: {
        name: "asc",
      },
    });

    return res.json({
      success: true,
      students,
    });
  } catch {
    return res.status(500).json({
      success: false,
    });
  }
};

export const getClassesForAttendance = async (req: Request, res: Response) => {
  try {
    const classes = await prisma.class.findMany({
      include: {
        students: true,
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

export const getTeacherAttendanceHistory = async (
  req: Request,
  res: Response,
) => {
  try {
    const userId = (req as any).user.id;

    const teacher = await prisma.teacher.findUnique({
      where: {
        userId,
      },
    });

    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: "Teacher not found",
      });
    }

    const attendances = await prisma.attendance.findMany({
      where: {
        teacherId: teacher.id,
      },

      include: {
        class: true,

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
      message: "Internal server error",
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

        attendanceRecords: {
          include: {
            student: true,
          },
        },
      },
    });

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
