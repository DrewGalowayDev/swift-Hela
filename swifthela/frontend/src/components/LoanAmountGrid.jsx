import { motion } from 'framer-motion';
import clsx from 'clsx';
import { formatCurrency } from '../utils/formatters';

const LoanAmountGrid = ({ loanOptions, selectedAmount, onSelect }) => {
  return (
    <div>
      <h3 className="text-center font-bold mb-3" style={{ fontSize: '1.1rem', color: '#1a1a1a' }}>
        Select Your Loan Amount
      </h3>
      <div className="grid grid-cols-3 gap-2.5">
        {loanOptions.map((option) => {
          const isSelected = selectedAmount === option.amount;
          return (
            <motion.button
              key={option.amount}
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelect(option)}
              className={clsx(
                'rounded-xl py-3 px-2 text-center cursor-pointer transition-all duration-150',
                isSelected
                  ? 'bg-white border-2 border-green-dark'
                  : 'bg-white border border-gray-200 hover:border-green-dark'
              )}
              style={
                isSelected
                  ? { boxShadow: '0 0 0 3px rgba(26,92,26,0.15)' }
                  : {}
              }
            >
              <div className="font-bold text-green-dark" style={{ fontSize: '0.95rem' }}>
                Ksh {formatCurrency(option.amount)}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#888' }}>
                Fee: Ksh {formatCurrency(option.fee)}
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default LoanAmountGrid;
