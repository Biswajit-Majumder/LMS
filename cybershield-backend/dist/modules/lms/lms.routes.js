"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const lms_controller_1 = require("./lms.controller");
const authMiddleware_1 = require("../../middlewares/authMiddleware");
const rbac_1 = require("../../middlewares/rbac");
const tenantScope_1 = require("../../middlewares/tenantScope");
const router = (0, express_1.Router)();
router.use(authMiddleware_1.protectRoute);
router.use(tenantScope_1.tenantScopeMiddleware);
// All tenant users can fetch courses (employees see assigned/published; filtered in controller later)
router.get('/', lms_controller_1.fetchCourses);
// Only Tenant Admins and Content Creators can build new courses
router.post('/', (0, rbac_1.authorizeRoles)(rbac_1.Roles.TENANT_ADMIN, rbac_1.Roles.CONTENT_CREATOR), lms_controller_1.createCourse);
exports.default = router;
