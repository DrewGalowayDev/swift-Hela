const express = require('express');
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { applicantLimiter } = require('../middleware/rateLimiter');
const { checkEligibility } = require('../controllers/applicantController');

const router = express.Router();

router.post(
  '/check-eligibility',
  applicantLimiter,
  [
    body('fullName')
      .trim()
      .isLength({ min: 3, max: 80 })
      .withMessage('Full name must be between 3 and 80 characters'),
    body('phoneNumber')
      .trim()
      .matches(/^(07|01)\d{8}$/)
      .withMessage('Enter a valid Kenyan phone number (07XX or 01XX, 10 digits)'),
    body('idNumber')
      .trim()
      .matches(/^\d{7,8}$/)
      .withMessage('ID number must be 7 or 8 digits'),
    body('loanType')
      .isIn(['Business Loan', 'Personal Loan', 'Education Loan', 'Medical Loan', 'Emergency Loan'])
      .withMessage('Select a valid loan type'),
  ],
  validate,
  checkEligibility
);

module.exports = router;
