const totalSpent = (expenses) => {
  return expenses.reduce((total, expense) => total + Number(expense.amount), 0);
};

const equalShare = (people, expenses) => {
  return people.length > 0 ? totalSpent(expenses) / people.length : 0;
};

const formatAmount = (amount) =>
  `${Number(amount).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

const formattedDate = (createdAt) => {
  return createdAt ? new Date(createdAt).toLocaleDateString("en-GB") : "";
};

const totalPaid = (expenses, member) => {
  return expenses
    .filter((expense) => expense.paidBy === member)
    .reduce((total, expense) => total + Number(expense.amount), 0);
};

export { totalSpent, equalShare, formatAmount, formattedDate, totalPaid };
