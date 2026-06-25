import type { Request, Response } from "express";
import { prisma } from "../../config/prismaConfig.js";

export const createQuiz = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;

    const teacher = await prisma.teacher.findUnique({
      where: {
        userId,
      },
    });

    if (!teacher) {
      return res
        .status(404)

        .json({
          message: "Teacher not found",
        });
    }

    const {
      title,

      description,

      classId,

      duration,

      maxAttempts,

      questions,
    } = req.body;

    let allowRetry = false;

    if (maxAttempts > 1) {
      allowRetry = true;
    }

    const quiz = await prisma.quiz.create({
      data: {
        title,

        description,

        duration,

        maxAttempts,

        allowRetry,

        classId,

        teacherId: teacher.id,

        questions: {
          create: questions.map(
            (
              q: any,

              index: number,
            ) => ({
              text: q.text,

              marks: q.marks,

              type: q.type,

              order: index,

              options: {
                create: q.options.map(
                  (
                    o: any,

                    i: number,
                  ) => ({
                    text: o.text,

                    isCorrect: o.isCorrect,

                    order: i,
                  }),
                ),
              },
            }),
          ),
        },
      },

      include: {
        questions: {
          include: {
            options: true,
          },
        },
      },
    });

    return res
      .status(201)

      .json({
        success: true,

        quiz,
      });
  } catch (error) {
    console.log(error);

    return res
      .status(500)

      .json({
        message: "Server error",
      });
  }
};

export const getTeacherQuizzes = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;

    const teacher = await prisma.teacher.findUnique({
      where: {
        userId: userId,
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
        teacherId: teacher.id,
      },

      include: {
        class: true,
        questions: { include: { options: true } },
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

export const getQuizById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const userId = (req as any).user.id;

    const teacher = await prisma.teacher.findUnique({
      where: {
        userId: userId,
      },
    });

    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: "Teacher not found",
      });
    }

    const quiz = await prisma.quiz.findFirst({
      where: {
        id: id as string,
        teacherId: teacher.id,
      },

      include: {
        class: true,

        questions: {
          include: {
            options: true,
          },
        },
      },
    });

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found",
      });
    }

    return res.json({
      success: true,
      quiz,
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: "Error",
    });
  }
};

export const updateQuiz = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const {
      title,

      description,

      duration,

      passingScore,

      allowRetry,

      maxAttempts,

      startDate,

      endDate,

      isAvailable,

      isPublished,
    } = req.body;

    const updated = await prisma.quiz.update({
      where: {
        id: id as string,
      },

      data: {
        title,

        description,

        duration,

        passingScore,

        allowRetry,

        maxAttempts,

        startDate,

        endDate,

        isAvailable,

        isPublished,
      },
    });

    return res.json({
      success: true,

      updated,
    });
  } catch {
    return res.status(500).json({
      success: false,
    });
  }
};

export const deleteQuiz = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const userId = (req as any).user.id;

    const teacher = await prisma.teacher.findUnique({
      where: {
        userId: userId,
      },
    });

    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: "Teacher not found",
      });
    }

    const quiz = await prisma.quiz.findFirst({
      where: {
        id: id as string,
        teacherId: teacher.id,
      },
    });

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found",
      });
    }

    await prisma.quiz.delete({
      where: {
        id: id as string,
      },
    });

    return res.json({
      success: true,
      message: "Quiz deleted",
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: "Error",
    });
  }
};

export const toggleQuizAvailability = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const userId = (req as any).user.id;

    const teacher = await prisma.teacher.findUnique({
      where: {
        userId: userId,
      },
    });

    if (!teacher  ) {
      return res.status(404).json({
        message: "Quiz not found",
      });
    }

    const quiz = await prisma.quiz.findFirst({
      where: {
        id: id as string,
        teacherId: teacher.id,
      },
    });

    if (!quiz) {
      return res.status(404).json({
        message: "Quiz not found",
      });
    }

    const updated = await prisma.quiz.update({
      where: {
        id: id as string,
      },

      data: {
        isAvailable: !quiz.isAvailable,
      },
    });

    return res.json({
      success: true,
      updated,
    });
  } catch {
    return res.status(500).json({
      message: "Error",
    });
  }
};

export const getQuizResults = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const results = await prisma.studentQuiz.findMany({
      where: {
        quizId: id as string,
      },

      include: {
        student: true,

        answers: {
          include: {
            question: true,

            selectedOption: true,
          },
        },
      },
    });

    return res.json({
      success: true,
      results,
    });
  } catch {
    return res.status(500).json({
      message: "Error",
    });
  }
};
