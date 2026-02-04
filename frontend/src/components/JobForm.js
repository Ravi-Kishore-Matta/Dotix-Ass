import { useState } from 'react';
import { api } from '../api';

export default function JobForm({ onCreated }) {
  const [taskName, setTaskName] = useState('');
  const [payload, setPayload] = useState('{}');
  const [priority, setPriority] = useState('Low');

  const createJob = async () => {
    if (!taskName.trim()) {
      alert('❌ Task Name is required');
      return;
    }

    let parsedPayload;
    try {
      parsedPayload = JSON.parse(payload);
    } catch {
      alert(
        '❌ Invalid JSON payload.\n\nExample:\n{\n  "key": "value"\n}'
      );
      return;
    }

    try {
      await api.post('/jobs', {
        taskName,
        payload: parsedPayload,
        priority
      });

      setTaskName('');
      setPayload('{}');
      setPriority('Low');
      onCreated();
    } catch (err) {
      console.error('Backend Error:', err);

      if (err.response) {
        alert(
          `❌ Backend Error:\n${JSON.stringify(
            err.response.data,
            null,
            2
          )}`
        );
      } else if (err.request) {
        alert('❌ Backend not responding. Is server running on port 5000?');
      } else {
        alert(`❌ Error: ${err.message}`);
      }
    }
  };

  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        padding: '20px',
        borderRadius: '8px',
        boxShadow: '0 6px 16px rgba(0,0,0,0.08)',
        maxWidth: '500px'
      }}
    >
      <h3 style={{ marginBottom: '15px' }}>Create Job</h3>

      <input
        type="text"
        placeholder="Task Name"
        value={taskName}
        onChange={e => setTaskName(e.target.value)}
        style={{
          width: '100%',
          padding: '10px',
          borderRadius: '6px',
          border: '1px solid #ccc',
          marginBottom: '12px'
        }}
      />

      <textarea
        rows="6"
        value={payload}
        onChange={e => setPayload(e.target.value)}
        style={{
          width: '100%',
          padding: '10px',
          borderRadius: '6px',
          border: '1px solid #ccc',
          fontFamily: 'monospace',
          marginBottom: '12px'
        }}
      />

      <select
        value={priority}
        onChange={e => setPriority(e.target.value)}
        style={{
          width: '100%',
          padding: '10px',
          borderRadius: '6px',
          border: '1px solid #ccc',
          marginBottom: '16px'
        }}
      >
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <button
        onClick={createJob}
        style={{
          width: '100%',
          padding: '10px',
          backgroundColor: '#4f46e5',
          color: '#ffffff',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '15px',
          fontWeight: 'bold'
        }}
      >
        Create Job
      </button>
    </div>
  );
}
