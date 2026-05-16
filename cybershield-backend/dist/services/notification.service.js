"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dispatchNotification = exports.NotificationChannel = void 0;
const email_service_1 = require("./email.service");
var NotificationChannel;
(function (NotificationChannel) {
    NotificationChannel["IN_APP"] = "IN_APP";
    NotificationChannel["EMAIL"] = "EMAIL";
    NotificationChannel["BOTH"] = "BOTH";
})(NotificationChannel || (exports.NotificationChannel = NotificationChannel = {}));
/**
 * Service to dispatch role-aware notifications
 */
const dispatchNotification = async (payload) => {
    // 1. Save In-App Notification if requested
    if (payload.channel === NotificationChannel.IN_APP || payload.channel === NotificationChannel.BOTH) {
        // e.g. await prisma.notification.create({ ... })
        console.log(`Saved In-App notification for User ${payload.userId} [${payload.role}]`);
    }
    // 2. Dispatch Email if requested
    if ((payload.channel === NotificationChannel.EMAIL || payload.channel === NotificationChannel.BOTH) && payload.emailAddress) {
        await (0, email_service_1.sendEmail)({
            to: payload.emailAddress,
            subject: 'CyberShield Notification',
            templateId: 'system_alert',
            variables: { message: payload.message },
            tenantId: payload.tenantId
        });
    }
};
exports.dispatchNotification = dispatchNotification;
