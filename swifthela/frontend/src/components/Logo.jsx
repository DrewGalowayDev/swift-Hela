import { DollarSign } from 'lucide-react';

const Logo = ({ size = 'default' }) => {
  const isLarge = size === 'large';

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="flex items-center justify-center bg-white rounded-xl shadow-sm"
        style={{ width: isLarge ? 60 : 48, height: isLarge ? 60 : 48 }}
      >
        <div className="flex flex-col items-center justify-center">
          <DollarSign size={isLarge ? 24 : 20} className="text-green-dark" strokeWidth={3} />
          <span
            className="text-green-dark font-bold leading-none"
            style={{ fontSize: isLarge ? '0.45rem' : '0.38rem', letterSpacing: '0.03em' }}
          >
            EXTRA MKOPO
          </span>
        </div>
      </div>
      {isLarge && (
        <p className="text-center text-sm italic" style={{ color: '#888', fontSize: '0.9rem' }}>
          Kuza, Imarisha, Endeleza Vijana!
        </p>
      )}
    </div>
  );
};

export default Logo;
