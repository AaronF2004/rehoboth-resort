const generateBookingCode = () => {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `REH-${year}-${rand}`;
};

module.exports = { generateBookingCode };