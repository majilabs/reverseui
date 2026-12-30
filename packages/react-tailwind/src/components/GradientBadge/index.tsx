export interface GradientBadgeProps {
  label?: string;
}

const GradientBadge = (props: GradientBadgeProps) => {
  const { label = '' } = props;

  return (
    <>
      <style>{`
        @keyframes gradient-badge-sweep {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
      <div className="relative rounded-full px-3.5 py-1 text-sm font-normal bg-gradient-to-br from-[rgba(202,183,255,0.04)] via-[rgba(255,155,197,0.04)] to-[rgba(255,202,149,0.04)] shadow-[inset_0_-4px_12px_rgba(212,158,255,0.12)]">
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{
            backgroundImage:
              'linear-gradient(135deg, rgba(202,183,255,.2) 0%, rgba(255,155,197,.2) 50%, rgba(255,202,149,.2) 100%)',
            backgroundSize: '200% 200%',
            animation: 'gradient-badge-sweep 5s ease infinite',
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            padding: 1,
          }}
        />
        <span
          className="bg-clip-text text-transparent"
          style={{
            backgroundImage:
              'linear-gradient(135deg, #cab7ff 0%, #ff9bc5 50%, #ffca95 100%)',
            backgroundSize: '200% 200%',
            animation: 'gradient-badge-sweep 5s ease infinite',
          }}
        >
          {label}
        </span>
      </div>
    </>
  );
};

export default GradientBadge;
