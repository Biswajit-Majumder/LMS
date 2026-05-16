"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchUsers = exports.createUser = void 0;
const client_1 = require("@prisma/client");
const bcrypt_1 = __importDefault(require("bcrypt"));
const auditLog_service_1 = require("../../services/auditLog.service");
const prisma = new client_1.PrismaClient();
const createUser = async (req, res) => {
    try {
        const { email, password, role, firstName, lastName, department } = req.body;
        const tenantId = req.tenantId;
        if (!tenantId) {
            return res.status(400).json({ error: 'Tenant context required' });
        }
        const salt = await bcrypt_1.default.genSalt(10);
        const passwordHash = await bcrypt_1.default.hash(password, salt);
        const user = await prisma.user.create({
            data: {
                tenantId,
                email,
                passwordHash,
                role,
                firstName,
                lastName,
                department
            }
        });
        const actor = req.user;
        await (0, auditLog_service_1.createAuditLog)({
            tenantId,
            userId: actor?.userId,
            action: 'CREATE_USER',
            ipAddress: req.ip,
            newValue: { id: user.id, email: user.email, role: user.role }
        });
        // Remove passwordHash before sending response
        const { passwordHash: _, ...userWithoutPassword } = user;
        res.status(201).json({ message: 'User created successfully', data: userWithoutPassword });
    }
    catch (error) {
        res.status(500).json({ error: 'Server error while creating user' });
    }
};
exports.createUser = createUser;
const fetchUsers = async (req, res) => {
    try {
        const tenantId = req.tenantId;
        if (!tenantId) {
            return res.status(400).json({ error: 'Tenant context required' });
        }
        const users = await prisma.user.findMany({
            where: {
                tenantId
            },
            select: {
                id: true,
                email: true,
                role: true,
                firstName: true,
                lastName: true,
                department: true,
                createdAt: true
            }
        });
        res.status(200).json({ data: users });
    }
    catch (error) {
        res.status(500).json({ error: 'Server error while fetching users' });
    }
};
exports.fetchUsers = fetchUsers;
