export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-KE').format(amount);
};

export const maskPhone = (phone) => {
  if (!phone || phone.length < 6) return phone;
  return phone.slice(0, 4) + '****' + phone.slice(-2);
};
