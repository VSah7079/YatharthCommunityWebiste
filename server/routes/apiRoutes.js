// ==========================================================================
// SAMAJ CONNECT - REST API Routes Configuration
// ==========================================================================

const express = require('express');
const router = express.Router();
const api = require('../controllers/apiController');

// Status
router.get('/health', api.getHealth);

// Auth & Privacy
router.post('/auth/register', api.register);
router.post('/auth/login', api.login);
router.get('/auth/me', api.getMe);
router.put('/auth/privacy', api.updatePrivacy);

// Members
router.get('/members', api.getMembers);

// Matrimonial
router.get('/matrimonial', api.getMatrimonial);
router.post('/matrimonial/interest', api.sendMatrimonialInterest);

// Jobs
router.get('/jobs', api.getJobs);
router.post('/jobs', api.postJob);
router.post('/jobs/referral', api.requestReferral);
router.post('/jobs/apply', api.applyJob);

// Help & Blood SOS
router.get('/help', api.getHelpCases);
router.post('/help/donate', api.donateToCase);
router.get('/blood', api.getBloodDonors);

// Business
router.get('/business', api.getBusinesses);
router.post('/business/inquiry', api.sendBusinessInquiry);

// Events
router.get('/events', api.getEvents);
router.post('/events/register', api.registerEvent);

// Posts / Feed
router.get('/posts', api.getPosts);
router.post('/posts', api.createPost);
router.post('/posts/:id/like', api.likePost);
router.post('/posts/:id/comment', api.commentPost);

// Connections
router.get('/connections', api.getConnections);
router.post('/connections', api.createConnection);
router.put('/connections/:id/respond', api.respondConnection);

// Messages
router.get('/messages', api.getMessages);
router.post('/messages', api.sendMessage);

// Admin
router.get('/admin/metrics', api.getAdminMetrics);

// AI Features
router.post('/ai/resume-builder', api.aiResumeBuilder);
router.post('/ai/smart-search', api.aiSmartSearch);

module.exports = router;
