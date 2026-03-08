const { v4: uuidv4 } = require('uuid');
const pool = require('../db/connection');

const LOAN_OPTIONS = [
  { amount: 5500, fee: 100 },
  { amount: 6800, fee: 130 },
  { amount: 7800, fee: 170 },
  { amount: 9800, fee: 190 },
  { amount: 11200, fee: 230 },
  { amount: 16800, fee: 250 },
  { amount: 21200, fee: 270 },
  { amount: 25600, fee: 400 },
  { amount: 30000, fee: 470 },
  { amount: 35400, fee: 590 },
  { amount: 39800, fee: 730 },
  { amount: 44200, fee: 1010 },
  { amount: 48600, fee: 1600 },
  { amount: 60600, fee: 2050 },
];

const checkEligibility = async (req, res) => {
  try {
    const { fullName, phoneNumber, idNumber, loanType } = req.body;
    const uuid = uuidv4();
    const ipAddress = req.ip;
    const userAgent = req.get('User-Agent') || '';

    await pool.execute(
      `INSERT INTO applicants (uuid, full_name, phone_number, id_number, loan_type, ip_address, user_agent)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [uuid, fullName, phoneNumber, idNumber, loanType, ipAddress, userAgent]
    );

    const firstName = fullName.trim().split(' ')[0];

    res.json({
      success: true,
      applicant: {
        uuid,
        firstName,
        fullName,
        phone: phoneNumber,
        loanType,
      },
      loanOptions: LOAN_OPTIONS,
      terms: {
        interestRate: '10%',
        termMonths: 2,
      },
    });
  } catch (error) {
    console.error('Eligibility check error:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while processing your application. Please try again.',
    });
  }
};

module.exports = { checkEligibility };
