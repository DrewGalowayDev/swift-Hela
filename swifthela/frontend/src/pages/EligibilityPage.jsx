import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HandCoins } from 'lucide-react';
import EligibilityForm from '../components/EligibilityForm';
import { useApi } from '../hooks/useApi';

const EligibilityPage = () => {
  const navigate = useNavigate();
  const { isLoading, request } = useApi();

  const handleSubmit = async (formData) => {
    const data = await request('post', '/api/applicants/check-eligibility', formData);
    if (data?.success) {
      navigate('/loan-selection', {
        state: {
          applicant: data.applicant,
          loanOptions: data.loanOptions,
          terms: data.terms,
        },
      });
    }
  };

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
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-center gap-2 mb-3">
            <HandCoins size={24} className="text-green-dark" />
            <span className="text-green-dark font-bold" style={{ fontSize: '1.1rem' }}>
              Swift Hela
            </span>
          </div>
          <h1 className="text-center font-bold" style={{ fontSize: '1.3rem', color: '#1a1a1a' }}>
            Check Your Loan Eligibility
          </h1>
          <p className="text-center mt-1" style={{ color: '#888', fontSize: '0.9rem' }}>
            Find out how much you qualify for
          </p>
          <p
            className="text-center font-semibold mt-1"
            style={{ color: '#1a5c1a', fontSize: '0.95rem' }}
          >
            Ksh. 1,000 – 50,000
          </p>
        </div>

        {/* Form */}
        <EligibilityForm onSubmit={handleSubmit} isLoading={isLoading} />
      </div>
    </motion.div>
  );
};

export default EligibilityPage;
