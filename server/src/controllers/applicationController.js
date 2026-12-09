import Application from '../models/Application.test.js';

// CREATE: Add a new internship application
export const createApplication = async (req, res, next) => {
  try {
    if (
      !req.body ||
      typeof req.body !== 'object' ||
      Array.isArray(req.body)
    ) {
    return res.status(400).json({
      success: false,
      message: 'Request body must be a valid JSON object.'
    });
  }
    const { companyName, jobRole, applicationDate, jobLink, status } = req.body;

    if (!companyName || !jobRole || !applicationDate) {
      return res.status(400).json({
        success: false,
        message: 'Company name, job role, and application date are required.'
      });
    }

    const application = await Application.create({
      companyName,
      jobRole,
      applicationDate,
      jobLink,
      status
    });

    res.status(201).json({
      success: true,
      data: application
    });
  } catch (error) {
    next(error);
  }
};

// READ: Get all internship applications
export const getApplications = async (req, res, next) => {
  try {
    const applications = await Application.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: applications
    });
  } catch (error) {
    next(error);
  }
};

// READ: Get one application by ID
export const getApplicationById = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found.'
      });
    }

    res.status(200).json({
      success: true,
      data: application
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE: Update an existing application

export const updateApplication = async (req, res, next) => {
  try {
    if (
  !req.body ||
  typeof req.body !== 'object' ||
  Array.isArray(req.body)
) {
  return res.status(400).json({
    success: false,
    message: 'Request body must be a valid JSON object.'
  });
}
    const allowedFields = [
      'companyName',
      'jobRole',
      'applicationDate',
      'jobLink',
      'status'
    ];

    const updateData = {};

    for (const field of allowedFields) {
      if (Object.hasOwn(req.body, field)) {
        updateData[field] = req.body[field];
      }
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide at least one valid field to update.'
      });
    }

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true
      }
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found.'
      });
    }

    res.status(200).json({
      success: true,
      data: application
    });
  } catch (error) {
    next(error);
  }
};


// DELETE: Delete an application
export const deleteApplication = async (req, res, next) => {
  try {
    const application = await Application.findByIdAndDelete(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found.'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Application deleted successfully.'
    });
  } catch (error) {
    next(error);
  }
};
