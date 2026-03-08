import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Logo from '../components/Logo';
import FeatureGrid from '../components/FeatureGrid';
import SecurityBadges from '../components/SecurityBadges';
import FlagStripe from '../components/FlagStripe';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen flex flex-col items-center px-4 py-8"
      style={{ backgroundColor: '#f0efe8' }}
    >
      <div className="w-full" style={{ maxWidth: 420 }}>
        {/* Logo */}
        <div className="mb-6">
          <Logo size="large" />
        </div>

        {/* Hero Card */}
        <div
          className="bg-white rounded-2xl overflow-hidden"
          style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
        >
          <FlagStripe />
          <div className="p-7">
            <h1
              className="text-green-dark mb-2"
              style={{ fontSize: '2.2rem', fontWeight: 800, lineHeight: 1.1 }}
            >
              Ksh. 1,000 - 50,000
            </h1>
            <p style={{ color: '#555', fontSize: '0.9rem' }}>
              Youth empowerment financing available nationwide
            </p>
            <FeatureGrid />
          </div>
        </div>

        {/* Apply Now Button */}
        <button
          onClick={() => navigate('/eligibility')}
          className="btn-gradient w-full rounded-xl flex items-center justify-center gap-2 mt-4"
          style={{
            height: 56,
            fontSize: '1rem',
            boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
          }}
        >
          Apply Now <ArrowRight size={18} />
        </button>

        {/* Security Section */}
        <SecurityBadges />
      </div>
    </motion.div>
  );
};

export default LandingPage;
