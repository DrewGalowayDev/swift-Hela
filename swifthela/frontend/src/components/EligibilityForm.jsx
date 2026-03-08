import { useForm } from 'react-hook-form';
import { Lock, Users, Loader2 } from 'lucide-react';
import FlagStripe from './FlagStripe';

const loanTypes = [
  'Business Loan',
  'Personal Loan',
  'Education Loan',
  'Medical Loan',
  'Emergency Loan',
];

const inputClass =
  'w-full px-4 py-3.5 rounded-xl border text-[0.95rem] outline-none transition-all duration-200 focus:border-green-dark focus:shadow-[0_0_0_3px_rgba(26,92,26,0.1)]';

const EligibilityForm = ({ onSubmit, isLoading }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  return (
    <div className="bg-white rounded-2xl" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
      <FlagStripe />
      <form onSubmit={handleSubmit(onSubmit)} className="p-7 flex flex-col gap-3.5">
        {/* Full Name */}
        <div>
          <input
            {...register('fullName', {
              required: 'Full name is required',
              minLength: { value: 3, message: 'Name must be at least 3 characters' },
              maxLength: { value: 80, message: 'Name must be under 80 characters' },
            })}
            placeholder="Full Name"
            className={inputClass}
            style={{ borderColor: errors.fullName ? '#dc2626' : '#e0e0e0' }}
          />
          {errors.fullName && (
            <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <input
            {...register('phoneNumber', {
              required: 'Phone number is required',
              pattern: {
                value: /^(07|01)\d{8}$/,
                message: 'Enter a valid Kenyan phone number (07XX or 01XX)',
              },
            })}
            type="tel"
            placeholder="Phone Number"
            className={inputClass}
            style={{ borderColor: errors.phoneNumber ? '#dc2626' : '#e0e0e0' }}
          />
          {errors.phoneNumber && (
            <p className="text-red-500 text-xs mt-1">{errors.phoneNumber.message}</p>
          )}
        </div>

        {/* ID Number */}
        <div>
          <input
            {...register('idNumber', {
              required: 'ID number is required',
              pattern: {
                value: /^\d{7,8}$/,
                message: 'ID number must be 7 or 8 digits',
              },
            })}
            placeholder="ID Number"
            className={inputClass}
            style={{ borderColor: errors.idNumber ? '#dc2626' : '#e0e0e0' }}
          />
          {errors.idNumber && (
            <p className="text-red-500 text-xs mt-1">{errors.idNumber.message}</p>
          )}
        </div>

        {/* Loan Type */}
        <div>
          <select
            {...register('loanType', { required: 'Please select a loan type' })}
            defaultValue=""
            className={inputClass}
            style={{
              borderColor: errors.loanType ? '#dc2626' : '#e0e0e0',
              color: '#333',
              appearance: 'none',
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 14px center',
            }}
          >
            <option value="" disabled style={{ color: '#999' }}>
              Select Loan Type
            </option>
            {loanTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.loanType && (
            <p className="text-red-500 text-xs mt-1">{errors.loanType.message}</p>
          )}
        </div>

        {/* Trust Badges */}
        <div className="flex items-center justify-center gap-2.5 mt-1">
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{ backgroundColor: '#e8f5e8', border: '1px solid #c8e6c8' }}
          >
            <Lock size={13} className="text-green-dark" />
            <span className="text-green-dark" style={{ fontSize: '0.82rem' }}>
              Secure Application
            </span>
          </div>
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{ backgroundColor: '#e8f5e8', border: '1px solid #c8e6c8' }}
          >
            <Users size={13} className="text-green-dark" />
            <span className="text-green-dark" style={{ fontSize: '0.82rem' }}>
              No CRB Check
            </span>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="btn-gradient w-full rounded-xl flex items-center justify-center gap-2"
          style={{
            height: 56,
            fontSize: '1rem',
            boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
          }}
        >
          {isLoading ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            'Check Eligibility →'
          )}
        </button>

        <p className="text-center" style={{ color: '#888', fontSize: '0.8rem' }}>
          No paperwork required. No guarantors needed.
        </p>
      </form>
    </div>
  );
};

export default EligibilityForm;
