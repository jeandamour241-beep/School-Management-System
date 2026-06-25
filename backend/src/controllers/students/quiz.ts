import type { Request, Response } from "express";
import { prisma } from "../../config/prismaConfig.js";


export const getAvailableQuizzes = async (req: Request, res: Response) => {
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

        message: "Student not found",
      });
    }

    const quizzes = await prisma.quiz.findMany({
      where: {
        classId: student.classId,

        isAvailable: true,
      },

      include: {
        class: true,

        teacher: true,

        questions: true,

        studentQuizzes: {
          where: {
            studentId: student.id,
          },
        },
      },
    });

    const formatted = quizzes.map((quiz) => {
      const attempts = quiz.studentQuizzes[0]?.attemptNumber || 0;

      return {
        ...quiz,

        attemptsUsed: attempts,

        attemptsLeft: quiz.maxAttempts - attempts,
      };
    });

    return res.json({
      success: true,

      quizzes: formatted,
    });
  } catch {
    return res.status(500).json({
      success: false,
    });
  }
};


export const getQuiz = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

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

    const quiz = await prisma.quiz.findFirst({
      where: {
        id: id as string,

        classId: student.classId,

        isAvailable: true,
      },

      include: {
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
      });
    }

    return res.json({
      success: true,

      quiz,
    });
  } catch {
    return res.status(500).json({
      success: false,
    });
  }
};

export const submitQuiz = async (
  req: Request,

  res: Response,
) => {
  try {
    const { id } = req.params;

    const {
      answers,

      timeTaken,
    } = req.body;

    const userId = (req as any).user.id;

    const student = await prisma.student.findUnique({
      where: {
        userId,
      },
    });

    if (!student) {
      return res.status(404).json({
        message: "Student missing",
      });
    }

    const quiz = await prisma.quiz.findUnique({
      where: {
        id: id as string,
      },

      include: {
        questions: {
          include: {
            options: true,
          },
        },
      },
    });

    if (!quiz) {
      return res.status(404).json({
        message: "Quiz missing",
      });
    }

    //////////////////////////////////////////////////////
    // FIND OLD ATTEMPT
    //////////////////////////////////////////////////////

    let studentQuiz = await prisma.studentQuiz.findFirst({
      where: {
        studentId: student.id,

        quizId: id as string,
      },
    });

    //////////////////////////////////////////////////////
    // CREATE FIRST ATTEMPT
    //////////////////////////////////////////////////////

    if (!studentQuiz) {
      studentQuiz = await prisma.studentQuiz.create({
        data: {
          studentId: student.id,

          quizId: id as string,

          attemptNumber: 0,

          score: 0,

          completed: true,

          timeTaken,
        },
      });
    }

    //////////////////////////////////////////////////////
    // BLOCK MAX ATTEMPTS
    //////////////////////////////////////////////////////

    if (studentQuiz.attemptNumber >= quiz.maxAttempts) {
      return res.status(403).json({
        success: false,

        message: "Maximum attempts reached",
      });
    }

    //////////////////////////////////////////////////////
    // CALCULATE SCORE
    //////////////////////////////////////////////////////

    let score = 0;

    for (const answer of answers) {
      const question = quiz.questions.find((q: { id: string }) => q.id === answer.questionId);

      if (!question) continue;

      let correct = false;

      if (
        question.type === "MULTIPLE_CHOICE" ||
        question.type === "TRUE_FALSE"
      ) {
        const option = question.options.find(
          (o: { id: string }) => o.id === answer.selectedOptionId,
        );

        correct = option?.isCorrect ?? false;
      }

      if (question.type === "SHORT_ANSWER") {
        const correctAnswer = question.options[0]?.text.trim().toLowerCase();
          answer.textAnswer

            ?.trim()

            .toLowerCase() ===
          question.options[0]?.text

            .trim()

            .toLowerCase();
      }

      if (correct) {
        score += question.marks;
      }
    }

    //////////////////////////////////////////////////////
    // UPDATE SAME RECORD
    //////////////////////////////////////////////////////

    const updated = await prisma.studentQuiz.update({
      where: {
        id: studentQuiz.id,
      },

      data: {
        score,

        completed: true,

        submittedAt: new Date(),

        timeTaken,

        attemptNumber: {
          increment: 1,
        },
      },
    });

    return res.json({
      success: true,

      studentQuizId: updated.id,

      score,

      attempts: updated.attemptNumber,
    });
  } catch {
    return res.status(500).json({
      success: false,
    });
  }
};

export const getSingleResult = async (
  req: Request,

  res: Response,
) => {
  try {
    const { id } = req.params;

    const result = await prisma.studentQuiz.findUnique({
      where: {
        id: id as string,
      },

      include: {
        quiz: {
          include: {
            class: true,

            questions: true,
          },
        },
      },
    });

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
