"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tenantScopeMiddleware = void 0;
/**
 * Middleware to enforce tenant context inside a request.
 * Expects 'x-tenant-id' header or extracting tenantId from the verified JWT.
 */
const tenantScopeMiddleware = (req, res, next) => {
    // In a robust scenario, this string would originate from the JWT token for Employees/Managers.
    // For Super Admins managing tenants, they might pass 'x-tenant-id' explicitly.
    const tenantId = req.headers['x-tenant-id'];
    if (!tenantId) {
        return res.status(403).json({ error: 'Tenant context is missing (Missing x-tenant-id)' });
    }
    req.tenantId = tenantId;
    next();
};
exports.tenantScopeMiddleware = tenantScopeMiddleware;
