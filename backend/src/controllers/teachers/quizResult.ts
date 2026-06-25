import type { Request, Response } from "express";
import { prisma } from "../../config/prismaConfig.js";

export const getResultClasses = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;

    const teacher = await prisma.teacher.findUnique({
      where: { userId },
    });

    if (!teacher) {
      return res.status(404).json({
        success: false,
      });
    }

    const classes = await prisma.class.findMany({
      where: {
        quizzes: {
          some: {
            teacherId: teacher.id,
          },
        },
      },

      include: {
        quizzes: true,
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

export const getClassQuizzes = async (req: Request, res: Response) => {
  try {
    const { classId } = req.params;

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

    const quizzes = await prisma.quiz.findMany({
      where: {
        classId: classId as string,
        teacherId: teacher?.id,
      },

      include: {
        studentQuizzes: true,
      },

      orderBy: {
        createdAt: "desc",
      },
    });

    return res.json({
      success: true,
      quizzes,
    });
  } catch {
    return res.status(500).json({
      success: false,
    });
  }
};

export const getQuizResults = async (req: Request, res: Response) => {
  try {
    const { quizId } = req.params;

    const quiz = await prisma.quiz.findUnique({
      where: {
        id: quizId as string,
      },

      include: {
        questions: true,

        studentQuizzes: {
          include: {
            student: true,
          },
        },
      },
    });

    if (!quiz) {
      return res.status(404).json({
        success: false,
      });
    }

    const totalMarks = quiz.questions.reduce((sum, q) => sum + q.marks, 0);

    const scores = quiz.studentQuizzes.map((r) => r.score);

    const average =
      scores.length > 0
        ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
        : 0;

    const highest = scores.length > 0 ? Math.max(...scores) : 0;

    const lowest = scores.length > 0 ? Math.min(...scores) : 0;

    const passed = quiz.studentQuizzes.filter(
      (s) => s.score >= (quiz.passingScore ?? 50),
    ).length;

    const passRate =
      quiz.studentQuizzes.length > 0
        ? Math.round((passed / quiz.studentQuizzes.length) * 100)
        : 0;

    return res.json({
      success: true,

      totalMarks,

      average,

      highest,

      lowest,

      passRate,

      results: quiz.studentQuizzes,
    });
  } catch {
    return res.status(500).json({
      success: false,
    });
  }
};

