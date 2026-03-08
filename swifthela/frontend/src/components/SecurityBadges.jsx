import { Lock, Award, Shield, Users } from 'lucide-react';
import FlagStripe from './FlagStripe';

const badges = [
  { icon: Lock, text: 'SSL Secured' },
  { icon: Award, text: 'Licensed Program' },
  { icon: Shield, text: 'Data Protected' },
  { icon: Users, text: 'Trusted' },
];

const SecurityBadges = () => {
  return (
    <div className="bg-white rounded-2xl mt-4" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
      <FlagStripe />
      <div className="p-5">
        <p className="text-center mb-4" style={{ color: '#555', fontSize: '0.9rem' }}>
          Your security is our priority
        </p>
        <div className="grid grid-cols-2 gap-2">
          {badges.map(({ icon: Icon, text }) => (
            <div
              key={text}
              className="flex items-center gap-2 px-4 py-2 rounded-full"
              style={{ backgroundColor: '#f0f0f0' }}
            >
              <Icon size={14} style={{ color: '#444' }} />
              <span style={{ fontSize: '0.82rem', color: '#444' }}>{text}</span>
            </div>
          ))}
        </div>
        <p className="text-center mt-3" style={{ color: '#888', fontSize: '0.8rem' }}>
          Empowering thousands of Kenyan youth
        </p>
      </div>
    </div>
  );
};

export default SecurityBadges;
