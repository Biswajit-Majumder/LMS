"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const dotenv_1 = __importDefault(require("dotenv"));
const rateLimiter_1 = require("./middlewares/rateLimiter");
const tenant_routes_1 = __importDefault(require("./modules/tenant/tenant.routes"));
const user_routes_1 = __importDefault(require("./modules/users/user.routes"));
const lms_routes_1 = __importDefault(require("./modules/lms/lms.routes"));
const phishing_routes_1 = __importDefault(require("./modules/phishing/phishing.routes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const port = process.env.PORT || 5000;
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use((0, morgan_1.default)('dev'));
// Apply global rate limiting
app.use(rateLimiter_1.apiLimiter);
// Healthcheck
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'CyberShield API is running' });
});
// Mounted Routes
app.use('/api/v1/tenants', tenant_routes_1.default);
app.use('/api/v1/users', user_routes_1.default);
app.use('/api/v1/lms', lms_routes_1.default);
app.use('/api/v1/phishing', phishing_routes_1.default);
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
