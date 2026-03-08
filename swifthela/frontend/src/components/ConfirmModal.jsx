import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

const ConfirmModal = ({ isOpen, onClose, onConfirm, loanData, phone }) => {
  if (!isOpen || !loanData) return null;

  const totalRepayment = loanData.amount + loanData.fee;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
            style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="relative bg-white rounded-2xl p-7 w-full shadow-xl"
            style={{ maxWidth: 340 }}
          >
            {/* Icon */}
            <div className="flex justify-center mb-4">
              <div
                className="flex items-center justify-center rounded-full"
                style={{
                  width: 60,
                  height: 60,
                  border: '2px solid #ddd',
                }}
              >
                <HelpCircle size={30} style={{ color: '#888' }} />
              </div>
            </div>

            <h2
              className="text-center font-bold mb-4"
              style={{ fontSize: '1.15rem', color: '#1a5c1a' }}
            >
              Confirm Loan Application
            </h2>

            <p className="mb-3" style={{ color: '#555', fontSize: '0.9rem' }}>
              You are applying for:
            </p>

            <div className="flex flex-col gap-2 mb-4">
              <div className="flex justify-between" style={{ fontSize: '0.9rem' }}>
                <span style={{ color: '#555' }}>Loan Amount:</span>
                <span className="font-bold" style={{ color: '#1a1a1a' }}>
                  Ksh {formatCurrency(loanData.amount)}
                </span>
              </div>
              <div className="flex justify-between" style={{ fontSize: '0.9rem' }}>
                <span style={{ color: '#555' }}>Processing Fee:</span>
                <span className="font-bold" style={{ color: '#1a1a1a' }}>
                  Ksh {formatCurrency(loanData.fee)}
                </span>
              </div>
              <div className="flex justify-between" style={{ fontSize: '0.9rem' }}>
                <span style={{ color: '#555' }}>Total Repayment:</span>
                <span className="font-bold" style={{ color: '#1a1a1a' }}>
                  Ksh {formatCurrency(totalRepayment)}
                </span>
              </div>
            </div>

            <hr style={{ borderColor: '#eee' }} className="mb-4" />

            <p
              className="font-bold mb-2"
              style={{ color: '#1a5c1a', fontSize: '0.88rem' }}
            >
              You will receive an M-Pesa prompt to pay the processing fee of Ksh{' '}
              {formatCurrency(loanData.fee)}
            </p>
            <p className="mb-5" style={{ color: '#555', fontSize: '0.82rem' }}>
              Phone: {phone}
            </p>

            <div className="flex gap-3">
              <button
                onClick={onConfirm}
                className="flex-1 py-3 rounded-lg font-bold text-white cursor-pointer transition-all"
                style={{ backgroundColor: '#1a5c1a', fontSize: '0.9rem' }}
              >
                Proceed to Payment
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-3 rounded-lg font-bold text-white cursor-pointer transition-all"
                style={{ backgroundColor: '#333', fontSize: '0.9rem' }}
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ConfirmModal;
