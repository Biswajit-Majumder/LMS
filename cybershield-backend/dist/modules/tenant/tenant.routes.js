"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tenant_controller_1 = require("./tenant.controller");
const authMiddleware_1 = require("../../middlewares/authMiddleware");
const rbac_1 = require("../../middlewares/rbac");
const router = (0, express_1.Router)();
// Only Super Admins can manage Tenants globally
router.use(authMiddleware_1.protectRoute);
router.use((0, rbac_1.authorizeRoles)(rbac_1.Roles.SUPER_ADMIN));
router.post('/', tenant_controller_1.createTenant);
router.get('/', tenant_controller_1.getTenants);
router.put('/:id/suspend', tenant_controller_1.suspendTenant);
exports.default = router;
