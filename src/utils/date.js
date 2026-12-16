export const defaultEndDate = (days = 7) => {
  const d = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};

export const hasEnded = (endDate) => Boolean(endDate) && new Date(endDate) <= new Date();
