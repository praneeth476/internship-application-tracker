import express from 'express';

import {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication
} from '../controllers/applicationController.js';

const router = express.Router();

// Create and get all applications
router.route('/')
  .post(createApplication)
  .get(getApplications);

// Get, update, and delete one application
router.route('/:id')
  .get(getApplicationById)
  .put(updateApplication)
  .delete(deleteApplication);

export default router;
