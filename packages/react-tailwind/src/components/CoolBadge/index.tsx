export interface CoolBadgeProps {
  color?: 'blue' | 'green';
  label?: string;
}

const CoolBadge = (props: CoolBadgeProps) => {
  const { color = 'green', label } = props;

  return (
    <>
      <style>{`
        @keyframes cool-badge-rotate {
          0% { transform: rotate(0); }
          100% { transform: rotate(1turn); }
        }
      `}</style>
      <div
        className={`relative inline-flex overflow-hidden rounded-full px-2.5 py-1 ${
          color === 'blue' ? 'bg-[#d1e7ff]' : 'bg-[#152829]'
        }`}
      >
        <div
          className={`pointer-events-none absolute inset-0 rounded-[inherit] ${
            color === 'blue' ? 'border border-[#b7dbff]' : 'border border-[#194b3a]'
          }`}
          style={{
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            maskComposite: 'exclude',
            WebkitMaskComposite: 'xor',
          }}
        >
          <div
            className="absolute -inset-px"
            style={{
              animation: 'cool-badge-rotate 4s linear infinite',
              background:
                color === 'blue'
                  ? 'conic-gradient(from 45deg at 50% 50%,#b7dbff,#0080ff80,#b7dbff,#b7dbff,#b7dbff,#0080ff,#b7dbff,#b7dbff,#b7dbff)'
                  : 'conic-gradient(from 45deg at 50% 50%, #194b3a, #26d97f66, #194b3a, #194b3a, #194b3a, #26d97f, #194b3a, #194b3a, #194b3a)',
            }}
          />
        </div>
        <span
          className={`text-[11px] font-medium ${
            color === 'blue' ? 'text-[#0080ff]' : 'text-[#26d97f]'
          }`}
        >
          {label}
        </span>
      </div>
    </>
  );
};

export default CoolBadge;
