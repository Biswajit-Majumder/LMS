"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmail = void 0;
const bullmq_1 = require("bullmq");
// We would normally connect to the Redis instance defined in our docker-compose
const emailQueue = new bullmq_1.Queue('emailQueue', {
    connection: {
        host: 'localhost',
        port: 6379
    }
});
/**
 * Service to dispatch emails to the Redis queue for async processing.
 * Represents the baseline integration for SMTP/O365/Google Workspace setups per tenant.
 */
const sendEmail = async (payload) => {
    try {
        // Determine provider logic based on tenantId's configuration later in the worker
        await emailQueue.add('sendEmailJob', payload);
        console.log(`Queued email for ${payload.to} against Tenant ${payload.tenantId}`);
    }
    catch (error) {
        console.error('Failed to queue email', error);
    }
};
exports.sendEmail = sendEmail;
