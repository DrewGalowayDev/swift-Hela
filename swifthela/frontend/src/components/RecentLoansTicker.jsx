import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Megaphone } from 'lucide-react';

const recentLoans = [
  { phone: '0713****12', amount: '13,200', time: '9 mins ago' },
  { phone: '0723****45', amount: '9,500', time: '2 mins ago' },
  { phone: '0701****78', amount: '25,000', time: '14 mins ago' },
  { phone: '0712****33', amount: '5,500', time: '1 min ago' },
  { phone: '0745****90', amount: '39,800', time: '5 mins ago' },
];

const RecentLoansTicker = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % recentLoans.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const loan = recentLoans[index];

  return (
    <div
      className="rounded-lg px-4 py-3 mb-3"
      style={{
        backgroundColor: '#e8f5e8',
        borderLeft: '4px solid #1a5c1a',
      }}
    >
      <div className="flex items-center gap-1.5 mb-1">
        <Megaphone size={14} className="text-green-dark" />
        <span className="font-bold text-green-dark" style={{ fontSize: '0.85rem' }}>
          Recent Loans
        </span>
      </div>
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          style={{ fontSize: '0.82rem', color: '#444' }}
        >
          {loan.phone} loaned Ksh {loan.amount} - {loan.time}
        </motion.p>
      </AnimatePresence>
    </div>
  );
};

export default RecentLoansTicker;
