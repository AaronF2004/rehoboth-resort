export const isValidIndianPhone = (phone = '') => {
  const cleaned = phone.replace(/\s+/g, '').replace(/^\+91/, '');
  return /^[6-9]\d{9}$/.test(cleaned);
};

export const getSessionToken = () => {
  let token = sessionStorage.getItem('rehoboth_session_token');
  if (!token) {
    token = `sess_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    sessionStorage.setItem('rehoboth_session_token', token);
  }
  return token;
};