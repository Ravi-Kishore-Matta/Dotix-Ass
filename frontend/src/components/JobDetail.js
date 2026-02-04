export default function JobDetail({ job }) {
  return (
    <pre
      style={{
        backgroundColor: '#f8fafc',
        padding: '16px',
        borderRadius: '8px',
        border: '1px solid #e5e7eb',
        fontSize: '14px',
        lineHeight: '1.5',
        color: '#111827',
        maxHeight: '300px',
        overflow: 'auto',
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.05)'
      }}
    >
      {JSON.stringify(job, null, 2)}
    </pre>
  );
}
