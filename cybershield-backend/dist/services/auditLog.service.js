"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAuditLog = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
/**
 * Service to immmutably log all critical actions across the system.
 */
const createAuditLog = async (payload) => {
    try {
        await prisma.auditLog.create({
            data: {
                tenantId: payload.tenantId,
                userId: payload.userId,
                action: payload.action,
                ipAddress: payload.ipAddress,
                oldValue: payload.oldValue ? JSON.parse(JSON.stringify(payload.oldValue)) : null,
                newValue: payload.newValue ? JSON.parse(JSON.stringify(payload.newValue)) : null,
                timestamp: new Date()
            }
        });
    }
    catch (error) {
        console.error('Failed to create audit log. Critical Failure:', error);
        // Depending on strictness, we might throw an error here to prevent the action 
        // from succeeding if logging fails.
    }
};
exports.createAuditLog = createAuditLog;
