"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const phishing_controller_1 = require("./phishing.controller");
const authMiddleware_1 = require("../../middlewares/authMiddleware");
const rbac_1 = require("../../middlewares/rbac");
const tenantScope_1 = require("../../middlewares/tenantScope");
const router = (0, express_1.Router)();
router.use(authMiddleware_1.protectRoute);
router.use(tenantScope_1.tenantScopeMiddleware);
// Only CISO and TENANT_ADMIN should manage/view phishing campaigns
router.get('/', (0, rbac_1.authorizeRoles)(rbac_1.Roles.TENANT_ADMIN, rbac_1.Roles.CISO), phishing_controller_1.fetchCampaigns);
router.post('/', (0, rbac_1.authorizeRoles)(rbac_1.Roles.TENANT_ADMIN), phishing_controller_1.createCampaign);
exports.default = router;
