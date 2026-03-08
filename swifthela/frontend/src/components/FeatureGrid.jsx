import { Zap, Smartphone, Shield, Users } from 'lucide-react';

const features = [
  { icon: Zap, label: 'Fast approval' },
  { icon: Smartphone, label: 'Paperless' },
  { icon: Shield, label: 'Secure' },
  { icon: Users, label: 'Youth-focused' },
];

const FeatureGrid = () => {
  return (
    <div className="grid grid-cols-2 gap-3 mt-5">
      {features.map(({ icon: Icon, label }) => (
        <div
          key={label}
          className="flex items-center gap-2 rounded-xl px-4 py-3"
          style={{ backgroundColor: '#e8f5e8' }}
        >
          <Icon size={18} className="text-green-dark flex-shrink-0" />
          <span className="text-sm font-medium" style={{ color: '#333' }}>
            {label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default FeatureGrid;
