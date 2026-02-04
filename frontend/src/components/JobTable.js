import { useEffect, useState } from 'react';
import { api } from '../api';

export default function JobTable({ reload }) {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    api.get('/jobs').then(res => setJobs(res.data));
  }, [reload]);

  const runJob = async id => {
    await api.post(`/run-job/${id}`);
    alert('🚀 Job started');
  };

  return (
    <div
      style={{
        marginTop: '30px',
        backgroundColor: '#ffffff',
        padding: '20px',
        borderRadius: '8px',
        boxShadow: '0 6px 16px rgba(0,0,0,0.08)'
      }}
    >
      <h3 style={{ marginBottom: '15px' }}>Jobs List</h3>

      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse'
        }}
      >
        <thead>
          <tr style={{ backgroundColor: '#f3f4f6' }}>
            <th style={thStyle}>Task</th>
            <th style={thStyle}>Priority</th>
            <th style={thStyle}>Status</th>
            <th style={thStyle}>Action</th>
          </tr>
        </thead>

        <tbody>
          {jobs.length === 0 && (
            <tr>
              <td colSpan="4" style={emptyStyle}>
                No jobs found
              </td>
            </tr>
          )}

          {jobs.map(job => (
            <tr key={job._id} style={{ borderBottom: '1px solid #e5e7eb' }}>
              <td style={tdStyle}>{job.taskName}</td>
              <td style={tdStyle}>{job.priority}</td>
              <td style={tdStyle}>
                <span
                  style={{
                    padding: '4px 10px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    backgroundColor:
                      job.status === 'completed'
                        ? '#dcfce7'
                        : job.status === 'running'
                        ? '#dbeafe'
                        : '#fef3c7',
                    color:
                      job.status === 'completed'
                        ? '#166534'
                        : job.status === 'running'
                        ? '#1e40af'
                        : '#92400e'
                  }}
                >
                  {job.status}
                </span>
              </td>
              <td style={tdStyle}>
                <button
                  onClick={() => runJob(job._id)}
                  disabled={job.status === 'running'}
                  style={{
                    padding: '6px 12px',
                    backgroundColor:
                      job.status === 'running' ? '#9ca3af' : '#10b981',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '6px',
                    cursor:
                      job.status === 'running' ? 'not-allowed' : 'pointer'
                  }}
                >
                  Run Job
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- Styles ---------- */

const thStyle = {
  textAlign: 'left',
  padding: '10px',
  fontSize: '14px',
  fontWeight: 'bold',
  borderBottom: '2px solid #e5e7eb'
};

const tdStyle = {
  padding: '10px',
  fontSize: '14px'
};

const emptyStyle = {
  padding: '15px',
  textAlign: 'center',
  color: '#6b7280'
};
