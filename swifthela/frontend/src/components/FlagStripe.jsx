const FlagStripe = ({ className = '' }) => {
  return (
    <div
      className={`flag-stripe w-full rounded-t-xl ${className}`}
      style={{ height: 6 }}
    />
  );
};

export default FlagStripe;
