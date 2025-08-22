export const totalAmount = (items) =>
  items.reduce((sum, it) => sum + Number(it.amount || 0), 0);
