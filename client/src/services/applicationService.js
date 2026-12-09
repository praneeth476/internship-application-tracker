import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

// Get all applications
export const getApplications = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// Create an application
export const createApplication = async (applicationData) => {
  const response = await axios.post(API_URL, applicationData);
  return response.data;
};

// Update an application
export const updateApplication = async (id, applicationData) => {
  const response = await axios.put(`${API_URL}/${id}`, applicationData);
  return response.data;
};

// Delete an application
export const deleteApplication = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};
