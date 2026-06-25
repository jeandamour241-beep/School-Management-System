import type { Request, Response } from "express";
import { prisma } from "../../config/prismaConfig.js";

export const getStudentResults = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;

    const student = await prisma.student.findUnique({
      where: { userId },
    });

    if (!student) {
      return res.status(404).json({
        success: false,
      });
    }

    const results = await prisma.studentQuiz.findMany({
      where: {
        studentId: student.id,
      },

      include: {
        quiz: {
          include: {
            questions: true,
          },
        },
      },

      orderBy: {
        submittedAt: "desc",
      },
    });

    return res.json({
      success: true,
      results,
    });
  } catch {
    return res.status(500).json({
      success: false,
    });
  }
};

export const getQuizSolution = async (req: Request, res: Response) => {
  try {
    const { studentQuizId } = req.params;

    const result = await prisma.studentQuiz.findUnique({
      where: {
        id: studentQuizId as string,
      },

      include: {
        quiz: {
          include: {
            questions: {
              include: {
                options: true,
              },
            },
          },
        },

        answers: {
          include: {
            selectedOption: true,
          },
        },
      },
    });

    if (!result) {
      return res.status(404).json({
        success: false,
      });
    }

    return res.json({
      success: true,
      result,
    });
  } catch {
    return res.status(500).json({
      success: false,
    });
  }
};

export const getStudentSolution = async (req: Request, res: Response) => {
  try {
    const { studentQuizId } = req.params;

    const result = await prisma.studentQuiz.findUnique({
      where: {
        id: studentQuizId as string,
      },

      include: {
        quiz: {
          include: {
            questions: {
              include: {
                options: true,
              },

              orderBy: {
                order: "asc",
              },
            },
          },
        },

        answers: true,
      },
    });

    if (!result) {
      return res.status(404).json({
        success: false,
      });
    }

    return res.json({
      success: true,
      result,
    });
  } catch {
    return res.status(500).json({
      success: false,
    });
  }
};
