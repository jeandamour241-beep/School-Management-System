import {prisma} from '../../config/prismaConfig.js';

export const isStudentAuthenticated = async (req: any, res: any) => {
    try {
        const userId = req.user.id;
        const student = await prisma.student.findUnique({
            where: { userId: userId }
        });
        if (!student) {
            return res.status(401).json({ success: false, message: 'Unauthorized' });
        }
        return res.status(200).json({ success: true, message: 'Student is authenticated', studentName: student.name });
    } catch (error) {
        return res.status(500).json({success: false, message: 'Internal server error' });
    }
}