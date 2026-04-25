type AmountInputProps = {
  value: number;
  onChange: (amount: number) => void;
};

export function AmountInput({ value, onChange }: AmountInputProps) {
  return (
    <label style={{ display: 'block' }}>
      Amount
      <input
        type="number"
        min="0"
        step="0.01"
        value={Number.isNaN(value) ? '' : value}
        onChange={(e) => onChange(Number(e.target.value))}
        placeholder="0.00"
        style={{
          display: 'block',
          width: '100%',
          padding: 10,
          borderRadius: 8,
          border: '1px solid #ccc',
          marginTop: 6,
        }}
      />
    </label>
  );
}
