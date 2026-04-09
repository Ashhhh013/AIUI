interface MacroInputProps {
  label: string;
  value: number;
  color: string;
  onChange: (value: number) => void;
}

const MacroInput = ({ label, value, color, onChange }: MacroInputProps) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
    <span style={{ fontSize: 11, color: '#666' }}>{label}</span>
    <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
      <input
        type="number"
        min={0}
        step={1}
        value={value || ''}
        placeholder="0"
        onChange={e => {
          const v = parseFloat(e.target.value);
          onChange(isNaN(v) ? 0 : v);
        }}
        style={{
          width: 64,
          background: '#111',
          border: `1px solid ${color}33`,
          borderRadius: 6,
          color,
          fontSize: 14,
          fontWeight: 600,
          padding: '5px 6px',
          textAlign: 'center',
        }}
      />
      <span style={{ fontSize: 11, color: '#555' }}>g</span>
    </div>
  </div>
);

export default MacroInput;
