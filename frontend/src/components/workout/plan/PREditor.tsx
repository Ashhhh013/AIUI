import type { PersonalRecords } from '../../../types/workout';

interface PREditorProps {
  prs: PersonalRecords;
  onChange: (prs: PersonalRecords) => void;
}

const inputStyle: React.CSSProperties = {
  width: 80,
  background: '#1a1a1a',
  border: '1px solid #333',
  borderRadius: 6,
  color: '#e0e0e0',
  fontSize: 14,
  padding: '4px 8px',
  textAlign: 'right',
};

const labelStyle: React.CSSProperties = {
  fontSize: 11,
  color: '#888',
  marginBottom: 3,
  textTransform: 'uppercase',
  letterSpacing: '0.5px',
};

const PREditor = ({ prs, onChange }: PREditorProps) => {
  const handleChange = (field: keyof Omit<PersonalRecords, 'unit'>, value: string) => {
    const num = parseFloat(value);
    onChange({ ...prs, [field]: isNaN(num) ? 0 : num });
  };

  const toggleUnit = () => {
    onChange({ ...prs, unit: prs.unit === 'kg' ? 'lbs' : 'kg' });
  };

  return (
    <div style={{
      background: '#141414',
      border: '1px solid #222',
      borderRadius: 10,
      padding: '14px 16px',
      marginBottom: 16,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#ccc' }}>个人最佳 (PR)</span>
        <button
          onClick={toggleUnit}
          style={{
            padding: '3px 10px',
            borderRadius: 12,
            border: '1px solid #333',
            background: '#222',
            color: '#aaa',
            fontSize: 12,
            cursor: 'pointer',
          }}
        >
          {prs.unit}
        </button>
      </div>

      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
        {(['squat', 'bench', 'deadlift'] as const).map(lift => {
          const labels = { squat: '深蹲', bench: '卧推', deadlift: '硬拉' };
          return (
            <div key={lift} style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={labelStyle}>{labels[lift]}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <input
                  type="number"
                  min={0}
                  step={2.5}
                  value={prs[lift] || ''}
                  placeholder="0"
                  onChange={e => handleChange(lift, e.target.value)}
                  style={inputStyle}
                />
                <span style={{ fontSize: 12, color: '#666' }}>{prs.unit}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PREditor;
