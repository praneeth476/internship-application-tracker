import { useEffect, useState } from 'react';
import {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication
} from './services/applicationService';

function App() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    companyName: '',
    jobRole: '',
    applicationDate: '',
    jobLink: '',
    status: 'Applied'
  });

  const [editingId, setEditingId] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const result = await getApplications();
      setApplications(result.data);
      setError('');
    } catch (err) {
      setError('Unable to load applications. Check your backend server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const resetForm = () => {
    setFormData({
      companyName: '',
      jobRole: '',
      applicationDate: '',
      jobLink: '',
      status: 'Applied'
    });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await updateApplication(editingId, formData);
      } else {
        await createApplication(formData);
      }

      resetForm();
      fetchApplications();
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong.');
    }
  };

  const handleEdit = (application) => {
    setEditingId(application._id);
    setFormData({
      companyName: application.companyName,
      jobRole: application.jobRole,
      applicationDate: application.applicationDate.slice(0, 10),
      jobLink: application.jobLink || '',
      status: application.status
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this application?'
    );

    if (!confirmed) return;

    try {
      await deleteApplication(id);
      fetchApplications();
    } catch (err) {
      setError('Unable to delete application.');
    }
  };

  const stats = {
    total: applications.length,
    applied: applications.filter((app) => app.status === 'Applied').length,
    interview: applications.filter((app) => app.status === 'Interview').length,
    selected: applications.filter((app) => app.status === 'Selected').length,
    rejected: applications.filter((app) => app.status === 'Rejected').length
  };


  const filteredApplications = applications.filter((application) => {
    const matchesSearch =
      application.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      application.jobRole.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === 'All' || application.status === filterStatus;

    return matchesSearch && matchesStatus;
  });


  return (
    <div className="app-container">
      <header className="header">
        <div>
          <h1>Internship Tracker</h1>
          <p>Manage your internship applications in one place.</p>
        </div>
      </header>

      <main>
        <section className="stats-grid">
          <div className="stat-card">
            <h3>Total Applications</h3>
            <p>{stats.total}</p>
          </div>
          <div className="stat-card">
            <h3>Applied</h3>
            <p>{stats.applied}</p>
          </div>
          <div className="stat-card">
            <h3>Interviews</h3>
            <p>{stats.interview}</p>
          </div>
          <div className="stat-card">
            <h3>Selected</h3>
            <p>{stats.selected}</p>
          </div>
          <div className="stat-card">
            <h3>Rejected</h3>
            <p>{stats.rejected}</p>
          </div>
        </section>

        <section className="form-section">
          <h2>{editingId ? 'Edit Application' : 'Add New Application'}</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <input
                type="text"
                name="companyName"
                placeholder="Company Name"
                value={formData.companyName}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="jobRole"
                placeholder="Job Role"
                value={formData.jobRole}
                onChange={handleChange}
                required
              />

              <input
                type="date"
                name="applicationDate"
                value={formData.applicationDate}
                onChange={handleChange}
                required
              />

              <input
                type="url"
                name="jobLink"
                placeholder="Job Link (optional)"
                value={formData.jobLink}
                onChange={handleChange}
              />

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="form-actions">
              <button type="submit">
                {editingId ? 'Update Application' : 'Add Application'}
              </button>

              {editingId && (
                <button type="button" onClick={resetForm}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {error && <p className="error-message">{error}</p>}

        
        <section className="applications-section">
          <div className="applications-header">
            <h2>Your Applications</h2>
        
            <div className="filter-controls">
              <input
                type="text"
                placeholder="Search company or job role..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
        
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>


          
          {loading ? (
            <p>Loading applications...</p>
          ) : applications.length === 0 ? (
            <p>No applications yet. Add your first application above.</p>
          ) : filteredApplications.length === 0 ? (
            <p>No matching applications found. Try a different search or filter.</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Job Role</th>
                    <th>Applied Date</th>
                    <th>Status</th>
                    <th>Job Link</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredApplications.map((application) => (
                    <tr key={application._id}>
                      <td>{application.companyName}</td>
                      <td>{application.jobRole}</td>
                      <td>
                        {new Date(application.applicationDate).toLocaleDateString()}
                      </td>
                      <td>
                        <span className={`status ${application.status.toLowerCase()}`}>
                          {application.status}
                        </span>
                      </td>
                      <td>
                        {application.jobLink ? (
                          <a
                            href={application.jobLink}
                            target="_blank"
                            rel="noreferrer"
                          >
                            View Job
                          </a>
                        ) : (
                          '-'
                        )}
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button
                            type="button"
                            onClick={() => handleEdit(application)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="delete-button"
                            onClick={() => handleDelete(application._id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
