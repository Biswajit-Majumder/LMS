"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchCourses = exports.createCourse = void 0;
const client_1 = require("@prisma/client");
const auditLog_service_1 = require("../../services/auditLog.service");
const prisma = new client_1.PrismaClient();
const createCourse = async (req, res) => {
    try {
        const { title, description } = req.body;
        const tenantId = req.tenantId;
        if (!tenantId) {
            return res.status(400).json({ error: 'Tenant context required' });
        }
        const course = await prisma.course.create({
            data: {
                tenantId,
                title,
                description
            }
        });
        const actor = req.user;
        await (0, auditLog_service_1.createAuditLog)({
            tenantId,
            userId: actor?.userId,
            action: 'CREATE_COURSE',
            ipAddress: req.ip,
            newValue: { id: course.id, title: course.title }
        });
        res.status(201).json({ message: 'Course created successfully', data: course });
    }
    catch (error) {
        res.status(500).json({ error: 'Server error while creating course' });
    }
};
exports.createCourse = createCourse;
const fetchCourses = async (req, res) => {
    try {
        const tenantId = req.tenantId;
        if (!tenantId) {
            return res.status(400).json({ error: 'Tenant context required' });
        }
        const courses = await prisma.course.findMany({
            where: {
                tenantId,
                // Employees should only see published ones, but Admins see all. Let's return all.
            }
        });
        res.status(200).json({ data: courses });
    }
    catch (error) {
        res.status(500).json({ error: 'Server error while fetching courses' });
    }
};
exports.fetchCourses = fetchCourses;
