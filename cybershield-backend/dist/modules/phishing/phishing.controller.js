"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchCampaigns = exports.createCampaign = void 0;
const client_1 = require("@prisma/client");
const auditLog_service_1 = require("../../services/auditLog.service");
const prisma = new client_1.PrismaClient();
const createCampaign = async (req, res) => {
    try {
        const { name, attackType } = req.body;
        const tenantId = req.tenantId;
        if (!tenantId) {
            return res.status(400).json({ error: 'Tenant context required' });
        }
        const campaign = await prisma.phishingCampaign.create({
            data: {
                tenantId,
                name,
                attackType,
                status: 'DRAFT' // Simulating Step 1 of the 6-step wizard
            }
        });
        const actor = req.user;
        await (0, auditLog_service_1.createAuditLog)({
            tenantId,
            userId: actor?.userId,
            action: 'CREATE_PHISHING_CAMPAIGN',
            ipAddress: req.ip,
            newValue: { id: campaign.id, name: campaign.name, type: attackType }
        });
        res.status(201).json({ message: 'Phishing campaign drafted successfully', data: campaign });
    }
    catch (error) {
        res.status(500).json({ error: 'Server error while creating campaign' });
    }
};
exports.createCampaign = createCampaign;
const fetchCampaigns = async (req, res) => {
    try {
        const tenantId = req.tenantId;
        if (!tenantId) {
            return res.status(400).json({ error: 'Tenant context required' });
        }
        const campaigns = await prisma.phishingCampaign.findMany({
            where: {
                tenantId
            }
        });
        res.status(200).json({ data: campaigns });
    }
    catch (error) {
        res.status(500).json({ error: 'Server error while fetching campaigns' });
    }
};
exports.fetchCampaigns = fetchCampaigns;
