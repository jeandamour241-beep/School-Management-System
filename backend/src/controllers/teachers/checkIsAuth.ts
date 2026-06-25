export const isTeacherAuthenticated = (req: any, res: any) => {
    try {
        return res.status(200).json({ success: true, message: 'Teacher is authenticated' });
    } catch (error) {
        return res.status(500).json({success: false, message: 'Internal server error' });
    }
}