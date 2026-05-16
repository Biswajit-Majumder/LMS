"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.suspendTenant = exports.getTenants = exports.createTenant = void 0;
const client_1 = require("@prisma/client");
const auditLog_service_1 = require("../../services/auditLog.service");
const prisma = new client_1.PrismaClient();
const createTenant = async (req, res) => {
    try {
        const { name, domain } = req.body;
        const tenant = await prisma.tenant.create({
            data: { name, domain }
        });
        // Cast req to any to read user safely or use AuthRequest interface
        const user = req.user;
        await (0, auditLog_service_1.createAuditLog)({
            userId: user?.userId,
            action: 'CREATE_TENANT',
            ipAddress: req.ip,
            newValue: { id: tenant.id, name: tenant.name }
        });
        res.status(201).json({ message: 'Tenant created successfully', data: tenant });
    }
    catch (error) {
        res.status(500).json({ error: 'Server error while creating tenant' });
    }
};
exports.createTenant = createTenant;
const getTenants = async (req, res) => {
    try {
        const tenants = await prisma.tenant.findMany();
        res.status(200).json({ data: tenants });
    }
    catch (error) {
        res.status(500).json({ error: 'Server error while fetching tenants' });
    }
};
exports.getTenants = getTenants;
const suspendTenant = async (req, res) => {
    try {
        const { id } = req.params;
        const tenant = await prisma.tenant.update({
            where: { id },
            data: { status: 'SUSPENDED' }
        });
        const user = req.user;
        await (0, auditLog_service_1.createAuditLog)({
            userId: user?.userId,
            tenantId: id,
            action: 'SUSPEND_TENANT',
            ipAddress: req.ip,
            oldValue: { status: 'ACTIVE' },
            newValue: { status: 'SUSPENDED' }
        });
        res.status(200).json({ message: 'Tenant suspended successfully', data: tenant });
    }
    catch (error) {
        res.status(500).json({ error: 'Server error while suspending tenant' });
    }
};
exports.suspendTenant = suspendTenant;
