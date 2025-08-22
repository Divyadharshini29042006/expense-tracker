export const formatCurrency = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(Number(n||0));

export const formatDate = (s) => {
  try { return new Date(s).toLocaleDateString("en-IN"); }
  catch { return s; }
};
