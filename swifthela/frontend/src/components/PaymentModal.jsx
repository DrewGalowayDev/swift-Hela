import { motion, AnimatePresence } from 'framer-motion';

const PaymentModal = ({ isOpen }) => {
  if (!isOpen) return null;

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
            style={{ backgroundColor: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(4px)' }}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="relative bg-white rounded-xl p-7 shadow-xl text-center"
            style={{ maxWidth: 320, width: '100%' }}
          >
            <h2 className="font-bold mb-2" style={{ fontSize: '1.1rem', color: '#1a1a1a' }}>
              Initiating Payment
            </h2>
            <p className="mb-6" style={{ color: '#888', fontSize: '0.9rem' }}>
              Connecting to M-Pesa...
            </p>
            <div className="flex justify-center">
              <div className="spinner" />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PaymentModal;
