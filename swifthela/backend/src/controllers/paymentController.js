const { v4: uuidv4 } = require('uuid');
const pool = require('../db/connection');

const initiatePayment = async (req, res) => {
  try {
    const { applicantUuid, loanAmount, processingFee, totalRepayment, loanType, phoneNumber } = req.body;

    const applicationUuid = uuidv4();

    // Save loan application
    await pool.execute(
      `INSERT INTO loan_applications (uuid, applicant_uuid, loan_amount, processing_fee, total_repayment, loan_type, status)
       VALUES (?, ?, ?, ?, ?, ?, 'pending')`,
      [applicationUuid, applicantUuid, loanAmount, processingFee, totalRepayment, loanType]
    );

    // Save payment attempt
    const mpesaRequestId = `mpesa_${uuidv4().slice(0, 12)}`;
    await pool.execute(
      `INSERT INTO payment_attempts (application_uuid, phone_number, amount, mpesa_request_id, status)
       VALUES (?, ?, ?, ?, 'initiated')`,
      [applicationUuid, phoneNumber, processingFee, mpesaRequestId]
    );

    // Simulate M-Pesa STK push
    console.log(`[M-Pesa STK] Sending prompt to ${phoneNumber} for Ksh ${processingFee}`);

    // Update loan application status
    await pool.execute(
      `UPDATE loan_applications SET status = 'payment_initiated' WHERE uuid = ?`,
      [applicationUuid]
    );

    res.json({
      success: true,
      message: 'M-Pesa prompt sent successfully',
      applicationUuid,
      phone: phoneNumber,
      amount: processingFee,
    });
  } catch (error) {
    console.error('Payment initiation error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to initiate payment. Please try again.',
    });
  }
};

module.exports = { initiatePayment };
