const BarsLoader = () => {
  return (
    <>
      <style>{`
        @keyframes bars-fill {
          0% { opacity: 0.2; }
          50% { opacity: 1; }
          100% { opacity: 0.2; }
        }
      `}</style>
      <div className="flex gap-1 border border-[#c5e2fe] p-1">
        {Array.from({ length: 12 }).map((_, index) => (
          <div
            key={index}
            className="h-5 w-2.5 bg-[#c5e2fe] [animation:bars-fill_1s_ease-in-out_infinite]"
            style={{ animationDelay: `${index * 0.08}s` }}
          />
        ))}
      </div>
    </>
  );
};

export default BarsLoader;
