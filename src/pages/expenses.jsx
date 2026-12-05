import { useState, useEffect } from "react";

import { TailSpin } from "react-loader-spinner";
import { LuWallet, LuReceipt, LuUsers, LuTrash2 } from "react-icons/lu";

import groupsStore from "../store/groupsStore.js";
import { getExpenses, deleteExpense } from "../api/expensesAPI.js";

const Expenses = () => {
  const groups = groupsStore((state) => state.groups);
  const fetchGroups = groupsStore((state) => state.fetchGroups);

  const [selectedGroupId, setSelectedGroupId] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadGroups = async () => {
      try {
        await fetchGroups();
      } catch (error) {
        console.error("Failed to fetch groups:", error);
      }
    };

    loadGroups();
  }, [fetchGroups]);

  useEffect(() => {
    if (groups.length > 0 && !selectedGroupId) {
      setSelectedGroupId(String(groups[0]._id));
    }
  }, [groups, selectedGroupId]);

  const selectedGroup = groups.find(
    (group) => String(group._id) === selectedGroupId,
  );

  useEffect(() => {
    if (!selectedGroupId) {
      setExpenses([]);
      return;
    }

    const loadExpenses = async () => {
      try {
        setLoading(true);

        const response = await getExpenses(selectedGroupId);
        setExpenses(response.expenses || []);
      } catch (error) {
        console.error("Failed to fetch expenses:", error);
        setExpenses([]);
      } finally {
        setLoading(false);
      }
    };

    loadExpenses();
  }, [selectedGroupId]);

  const filteredExpenses = expenses.map((expense) => ({
    ...expense,
    payerName: expense.paidBy || "Unknown",
  }));

  const totalSpent = filteredExpenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0,
  );

  const formatAmount = (amount) =>
    `₹${Number(amount).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;

  // const handleDeleteExpense = async (expense) => {
  //   try {
  //     await deleteExpense(selectedGroupId, expense._id);

  //     setExpenses((previousExpenses) =>
  //       previousExpenses.filter((item) => item._id !== expense._id),
  //     );
  //   } catch (error) {
  //     console.error(
  //       error.response?.data?.message || "Unable to delete expense",
  //     );
  //   }
  // };

  return (
    <section className="space-y-5 pt-20 pt-21 sm:pt-22 md:pt-23 lg:pt-24 bg-sky-50 min-h-screen px-3 md:px-4 pb-9">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-syne text-2xl font-bold text-slate-800">
            Expenses
          </h1>
          <p className="mt-1 text-sm text-slate-500 font-roboto">
            Track and manage your group expenses.
          </p>
        </div>

        {expenses.length > 0 ? (
          <select
            value={selectedGroupId}
            onChange={(e) => setSelectedGroupId(e.target.value)}
            className="w-full rounded-xl cursor-pointer border border-cyan-200 bg-white px-3 py-2.5 text-sm font-medium font-roboto text-slate-700 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 sm:w-52"
          >
            {groups.map((group) => (
              <option key={group._id} value={String(group._id)}>
                {group.name}
              </option>
            ))}
          </select>
        ) : (
          ""
        )}
      </div>

      {loading ? (
        <div className="h-[50vh] flex flex-col justify-center items-center">
          <TailSpin
            height="45"
            width="45"
            color="#0891b2"
            ariaLabel="loading"
            visible={true}
          />
          <p className="mt-3 text-center font-roboto text-lg text-slate-500">
            Loading your expense details...
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {/* Total Spent */}
            <div className="rounded-xl border border-cyan-200 bg-gradient-to-br from-cyan-50 to-white p-3 sm:p-4">
              <div className="flex items-center gap-2">
                <LuWallet size={18} className="text-cyan-700" />
                <p className="text-xs font-medium font-roboto text-slate-600 sm:text-sm">
                  Total Spent
                </p>
              </div>
              <p className="mt-3 text-xl font-roboto font-bold text-slate-800 sm:text-2xl">
                {formatAmount(totalSpent)}
              </p>
            </div>

            {/* Total Expenses */}
            <div className="rounded-xl border border-sky-200 bg-gradient-to-br from-sky-50 to-white p-3 sm:p-4">
              <div className="flex items-center gap-2">
                <LuReceipt size={18} className="text-sky-700" />
                <p className="text-xs font-roboto font-medium text-slate-600 sm:text-sm">
                  Total Expenses
                </p>
              </div>
              <p className="mt-3 font-roboto text-xl font-bold text-slate-800 sm:text-2xl">
                {filteredExpenses.length}
              </p>
            </div>

            {/* Group Members */}
            <div className="col-span-2 rounded-xl font-roboto border border-cyan-100 bg-gradient-to-br from-slate-50 to-white p-3 sm:col-span-1 sm:p-4">
              <div className="flex items-center gap-2">
                <LuUsers size={18} className="text-cyan-700" />
                <p className="text-xs font-medium text-slate-600 sm:text-sm">
                  Group Members
                </p>
              </div>
              <p className="mt-3 text-xl font-bold text-slate-800 sm:text-2xl">
                {selectedGroup?.members.length || 0}
              </p>
            </div>
          </div>

          {/* Expense List */}
          <div className="rounded-2xl border border-cyan-100 bg-white">
            <div className="flex items-center justify-between border-b border-cyan-100 bg-slate-200 rounded-t-2xl p-4">
              <div>
                <h2 className="font-syne text-lg font-bold text-slate-800">
                  {selectedGroup?.name || "Group Expenses"}
                </h2>
                <p className="mt-1 text-xs text-slate-500 font-roboto">
                  {filteredExpenses.length}{" "}
                  {filteredExpenses.length === 1 ? "expense" : "expenses"} found
                </p>
              </div>
              <LuReceipt size={21} className="text-cyan-700" />
            </div>

            {loading ? (
              <div className="h-[50vh] flex flex-col justify-center items-center">
                <TailSpin
                  height="45"
                  width="45"
                  color="#0891b2"
                  ariaLabel="loading"
                  visible={true}
                />
                <p className="mt-3 text-center font-roboto text-lg text-slate-500">
                  Loading your expense details...
                </p>
              </div>
            ) : filteredExpenses.length > 0 ? (
              <div className="divide-y divide-slate-100">
                {filteredExpenses.map((expense) => (
                  <div
                    key={expense._id}
                    className="flex items-center justify-between gap-3 font-roboto p-4 transition hover:bg-cyan-50/50"
                  >
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold text-slate-800">
                        {expense.description}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        Paid by {expense.payerName}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-3 pr-1">
                      <p className="text-sm font-bold text-slate-800">
                        {formatAmount(expense.amount)}
                      </p>
                      {/* <button
                        type="button"
                        onClick={() => handleDeleteExpense(expense)}
                        title="Delete expense"
                        aria-label={`Delete ${expense.description}`}
                        className="rounded-lg cursor-pointer p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                      >
                        <LuTrash2 size={17} />
                      </button> */}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="px-4 py-12 text-center">
                <LuReceipt size={32} className="mx-auto text-cyan-200" />
                <h3 className="mt-3 font-syne font-semibold text-slate-700">
                  No expenses found
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Add expenses to this group to see them here
                </p>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
};

export default Expenses;
