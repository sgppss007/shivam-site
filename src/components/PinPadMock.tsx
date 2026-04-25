type PinPadMockProps = {
  value: string;
  onChange: (pin: string) => void;
  maxLength?: number;
};

const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0'];

export function PinPadMock({ value, onChange, maxLength = 4 }: PinPadMockProps) {
  const append = (digit: string) => {
    if (digit === '⌫') {
      onChange(value.slice(0, -1));
      return;
    }

    if (value.length < maxLength) {
      onChange(`${value}${digit}`);
    }
  };

  return (
    <div>
      <p style={{ marginBottom: 8 }}>PIN: {'•'.repeat(value.length).padEnd(maxLength, '◦')}</p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(70px, 1fr))',
          gap: 8,
          maxWidth: 260,
        }}
      >
        {keys.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => append(key)}
            style={{
              padding: 12,
              borderRadius: 8,
              border: '1px solid #c8c8c8',
              background: '#fff',
              cursor: 'pointer',
            }}
          >
            {key}
          </button>
        ))}
      </div>
    </div>
  );
}
