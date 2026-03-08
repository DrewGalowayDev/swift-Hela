const express = require('express');
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { paymentLimiter } = require('../middleware/rateLimiter');
const { initiatePayment } = require('../controllers/paymentController');

const router = express.Router();

router.post(
  '/initiate',
  paymentLimiter,
  [
    body('applicantUuid')
      .trim()
      .notEmpty()
      .withMessage('Applicant UUID is required'),
    body('loanAmount')
      .isFloat({ min: 1000 })
      .withMessage('Invalid loan amount'),
    body('processingFee')
      .isFloat({ min: 1 })
      .withMessage('Invalid processing fee'),
    body('totalRepayment')
      .isFloat({ min: 1 })
      .withMessage('Invalid total repayment'),
    body('loanType')
      .isIn(['Business Loan', 'Personal Loan', 'Education Loan', 'Medical Loan', 'Emergency Loan'])
      .withMessage('Invalid loan type'),
    body('phoneNumber')
      .trim()
      .matches(/^(07|01)\d{8}$/)
      .withMessage('Invalid phone number'),
  ],
  validate,
  initiatePayment
);

module.exports = router;
