"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorizeRoles = exports.Roles = void 0;
var Roles;
(function (Roles) {
    Roles["SUPER_ADMIN"] = "SUPER_ADMIN";
    Roles["CISO"] = "CISO";
    Roles["TENANT_ADMIN"] = "TENANT_ADMIN";
    Roles["CONTENT_CREATOR"] = "CONTENT_CREATOR";
    Roles["MANAGER"] = "MANAGER";
    Roles["EMPLOYEE"] = "EMPLOYEE";
    Roles["NGO_ADMIN"] = "NGO_ADMIN";
})(Roles || (exports.Roles = Roles = {}));
/**
 * Middleware to strictly check allowed roles before accessing specific route logic.
 */
const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !req.user.role) {
            return res.status(401).json({ error: 'Not authorized' });
        }
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                error: `Role ${req.user.role} is not permitted to access this resource`
            });
        }
        next();
    };
};
exports.authorizeRoles = authorizeRoles;
