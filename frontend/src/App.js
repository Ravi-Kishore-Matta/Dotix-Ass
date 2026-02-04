import { useState } from 'react';
import JobForm from './components/JobForm';
import JobTable from './components/JobTable';

export default function App() {
  const [reload, setReload] = useState(false);

  return (
    <div style={{ padding: 20 }}>
      <h2>Job Scheduler Dashboard</h2>

      <JobForm onCreated={() => setReload(!reload)} />

      <hr />

      <JobTable reload={reload} />
    </div>
  );
}
