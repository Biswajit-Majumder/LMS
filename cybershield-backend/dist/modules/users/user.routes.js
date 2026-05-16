"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_controller_1 = require("./user.controller");
const authMiddleware_1 = require("../../middlewares/authMiddleware");
const rbac_1 = require("../../middlewares/rbac");
const tenantScope_1 = require("../../middlewares/tenantScope");
const router = (0, express_1.Router)();
// Routes protected by JWT + Tenant Scope
router.use(authMiddleware_1.protectRoute);
router.use(tenantScope_1.tenantScopeMiddleware);
// Tenant Admins and Managers can fetch users in their tenant
router.get('/', (0, rbac_1.authorizeRoles)(rbac_1.Roles.TENANT_ADMIN, rbac_1.Roles.MANAGER), user_controller_1.fetchUsers);
// Only Tenant Admins can create new users directly
router.post('/', (0, rbac_1.authorizeRoles)(rbac_1.Roles.TENANT_ADMIN), user_controller_1.createUser);
exports.default = router;
