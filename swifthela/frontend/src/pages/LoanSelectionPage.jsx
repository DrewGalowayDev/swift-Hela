import { useState } from 'react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import FlagStripe from '../components/FlagStripe';
import RecentLoansTicker from '../components/RecentLoansTicker';
import LoanAmountGrid from '../components/LoanAmountGrid';
import ConfirmModal from '../components/ConfirmModal';
import PaymentModal from '../components/PaymentModal';
import { useApi } from '../hooks/useApi';

const LoanSelectionPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isLoading, request } = useApi();

  const [selectedLoan, setSelectedLoan] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  // Redirect if no state
  if (!location.state?.applicant) {
    return <Navigate to="/eligibility" replace />;
  }

  const { applicant, loanOptions } = location.state;

  const handleGetLoan = () => {
    if (!selectedLoan) return;
    setShowConfirm(true);
  };

  const handleConfirmPayment = async () => {
    setShowConfirm(false);
    setShowPayment(true);

    try {
      await request('post', '/api/payments/initiate', {
        applicantUuid: applicant.uuid,
        loanAmount: selectedLoan.amount,
        processingFee: selectedLoan.fee,
        totalRepayment: selectedLoan.amount + selectedLoan.fee,
        loanType: applicant.loanType,
        phoneNumber: applicant.phone,
      });
    } catch {
      // Error already handled by useApi toast
    }

    setTimeout(() => {
      setShowPayment(false);
      toast.success(`M-Pesa prompt sent to ${applicant.phone}. Check your phone!`, {
        duration: 5000,
      });
    }, 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen"
      style={{ backgroundColor: '#f0efe8' }}
    >
      {/* Top Flag Stripe */}
      <div
        className="w-full"
        style={{
          height: 8,
          background: 'linear-gradient(90deg, #000000 33.3%, #cc2200 33.3% 66.6%, #1a5c1a 66.6%)',
        }}
      />

      <div className="flex flex-col items-center px-4 py-6">
        <div className="w-full" style={{ maxWidth: 460 }}>
          {/* Greeting Banner */}
          <div
            className="bg-white rounded-xl p-4 mb-3"
            style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
          >
            <p style={{ fontSize: '0.9rem', color: '#333', lineHeight: 1.5 }}>
              Hi{' '}
              <span className="font-bold text-green-dark">{applicant.fullName}</span>,
              you qualify for these loan options based on your{' '}
              <span className="font-bold" style={{ color: '#1a1a1a' }}>
                M-Pesa records
              </span>{' '}
              (2-month term at 10% interest).
            </p>
          </div>

          {/* Recent Loans Ticker */}
          <RecentLoansTicker />

          {/* Loan Amount Grid */}
          <div className="mb-4">
            <LoanAmountGrid
              loanOptions={loanOptions}
              selectedAmount={selectedLoan?.amount}
              onSelect={setSelectedLoan}
            />
          </div>

          {/* Get Loan Now Button */}
          <button
            onClick={handleGetLoan}
            disabled={!selectedLoan || isLoading}
            className="btn-gradient w-full rounded-xl flex items-center justify-center gap-2"
            style={{
              height: 56,
              fontSize: '1rem',
              boxShadow: selectedLoan ? '0 4px 15px rgba(0,0,0,0.3)' : 'none',
            }}
          >
            Get Loan Now →
          </button>

          {/* Back Link */}
          <button
            onClick={() => navigate('/')}
            className="flex items-center justify-center gap-1 w-full mt-4 cursor-pointer bg-transparent border-none"
            style={{ color: '#888', fontSize: '0.85rem' }}
          >
            <ArrowLeft size={14} />
            Back to Home
          </button>
        </div>
      </div>

      {/* Modals */}
      <ConfirmModal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={handleConfirmPayment}
        loanData={selectedLoan}
        phone={applicant.phone}
      />
      <PaymentModal isOpen={showPayment} />
    </motion.div>
  );
};

export default LoanSelectionPage;
