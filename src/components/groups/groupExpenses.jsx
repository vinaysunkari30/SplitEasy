import { useState } from "react";
import { useForm } from "react-hook-form";

import {
  LuReceipt,
  LuWallet,
  LuPencil,
  LuPlus,
  LuTrash2,
} from "react-icons/lu";
import { MdOutlineCurrencyRupee, MdReceiptLong } from "react-icons/md";
import { FiPlus } from "react-icons/fi";

import {
  createExpense,
  updateExpense,
  deleteExpense,
  getExpenses,
} from "../../api/expensesApi";
import { totalSpent, formatAmount } from "../../utils";

import Modal from "../common/modal";
import TextInput from "../common/textInput";
import LoadingButton from "../common/loadingButton";
import { ToastContainer, useToast } from "../common/toast";

const GroupExpenses = ({ group, people, expenses, setExpenses }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [loading, setLoading] = useState({ save: false, delete: null });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const { toasts, addToast, removeToast } = useToast();

  const getPayerName = (paidBy) => {
    return (
      people.find((member) => member.toLowerCase() === paidBy?.toLowerCase()) ||
      "Unknown member"
    );
  };

  const openAddModal = () => {
    setEditingExpense(null);
    reset({
      description: "",
      amount: "",
      paidBy: "",
    });
    setIsModalOpen(true);
  };

  const openEditModal = (expense) => {
    setEditingExpense(expense);
    reset({
      description: expense.description,
      amount: expense.amount,
      paidBy: expense.paidBy,
    });
    setIsModalOpen(true);
  };

  const handleExpenseSubmit = async (data) => {
    const expenseData = {
      description: data.description.trim(),
      amount: Number(data.amount),
      paidBy: data.paidBy,
    };

    try {
      setLoading((prev) => ({ ...prev, save: true }));
      if (editingExpense) {
        await updateExpense(group._id, editingExpense._id, expenseData);
      } else {
        await createExpense(group._id, expenseData);
      }
      const response = await getExpenses(group._id);
      setExpenses(response.expenses || []);
    } catch (error) {
      addToast(
        error.response?.data?.message || "Unable to save expense",
        "error",
      );
    } finally {
      reset();
      setLoading((prev) => ({ ...prev, save: false }));
      setIsModalOpen(false);
      if (editingExpense) {
        addToast(
          `${expenseData.description} expense updated successfully`,
          "success",
        );
      } else {
        addToast(
          `${expenseData.description} expense added successfully`,
          "success",
        );
      }
      setEditingExpense(null);
    }
  };

  const handleDeleteExpense = async (expense) => {
    try {
      setLoading((prev) => ({ ...prev, delete: expense._id }));
      await deleteExpense(group._id, expense._id);
      setExpenses((prev) => prev.filter((item) => item._id !== expense._id));
      addToast(
        `${expense.description} expense deleted successfully`,
        "success",
      );
    } catch (error) {
      addToast(
        error.response?.data?.message || "Unable to delete expense",
        "error",
      );
    } finally {
      setLoading((prev) => ({ ...prev, delete: null }));
    }
  };

  return (
    <div className="mt-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-syne text-xl font-bold text-slate-800 dark:text-slate-100">
            Group Expenses
          </h2>
          <p className="mt-1 font-roboto text-sm text-slate-500 dark:text-slate-400">
            View all expenses and who paid for them
          </p>
        </div>

        {expenses.length > 0 ? (
          <div className="w-full flex items-center gap-2 md:hidden">
            <div className="flex items-center gap-2 bg-white rounded-xl border border-cyan-100 hover:border-cyan-300 p-3 dark:bg-slate-900 dark:border-slate-700 dark:hover:border-cyan-700">
              <LuReceipt
                className="text-cyan-600 dark:text-cyan-400"
                size={18}
              />
              <span className="font-roboto text-sm font-semibold text-cyan-800 dark:text-cyan-300">
                {expenses.length} Expenses
              </span>
            </div>
            <button
              type="button"
              onClick={openAddModal}
              className="flex cursor-pointer items-center gap-2 rounded-xl bg-cyan-600 px-4 py-3 font-roboto text-sm font-semibold text-white transition hover:bg-cyan-700"
            >
              <LuPlus size={17} />
              Add Expense
            </button>
          </div>
        ) : (
          ""
        )}
      </div>

      {expenses.length > 0 ? (
        <>
          <div className="mb-3 flex items-center justify-between">
            <div className="flex justify-center items-center gap-3">
              <div className="hidden md:flex flex items-center gap-2 bg-white rounded-xl border border-cyan-100 bg-cyan-50 hover:border-cyan-300 p-3 md:py-4.5 dark:bg-slate-900 dark:border-slate-700 dark:hover:border-cyan-700">
                <LuReceipt
                  className="text-cyan-600 dark:text-cyan-400"
                  size={18}
                />
                <span className="font-roboto text-sm font-semibold text-cyan-800 dark:text-cyan-300">
                  {expenses.length} Expenses
                </span>
              </div>
              <div className="flex justify-between items-center border border-cyan-100 bg-white hover:border-cyan-300 gap-3 rounded-xl px-3 py-2 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-cyan-700">
                <div className="rounded-lg bg-cyan-50 p-1 dark:bg-cyan-950">
                  <LuWallet
                    className="text-cyan-600 dark:text-cyan-400"
                    size={18}
                  />
                </div>
                <div className="font-roboto">
                  <p className="text-xs text-cyan-700 dark:text-cyan-400">
                    Total amount spent
                  </p>
                  <p className="text-base flex items-center font-bold text-slate-800 dark:text-slate-100">
                    <MdOutlineCurrencyRupee className="font-bold" />
                    {formatAmount(totalSpent(expenses))}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 hidden md:flex">
              <button
                type="button"
                onClick={openAddModal}
                className="flex cursor-pointer items-center gap-2 rounded-xl bg-cyan-600 px-4 py-3 md:py-4 font-roboto text-sm font-semibold text-white transition hover:bg-cyan-700"
              >
                <LuPlus size={17} />
                Add Expense
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-cyan-200 bg-white font-roboto dark:border-slate-700 dark:bg-slate-900">
            <div className="overflow-x-auto scroll">
              <div className="min-w-[500px]">
                <div className="grid grid-cols-[1.5fr_1.5fr_1.5fr_100px] items-center gap-4 border-b border-cyan-100 bg-slate-200 p-4 dark:border-slate-700 dark:bg-slate-800">
                  <span className="text-xs font-semibold uppercase tracking-wide text-cyan-800 dark:text-cyan-300">
                    Description
                  </span>
                  <span className="text-center text-xs font-semibold uppercase tracking-wide text-cyan-800 dark:text-cyan-300">
                    Paid By
                  </span>
                  <span className="text-center text-xs font-semibold uppercase tracking-wide text-cyan-800 dark:text-cyan-300">
                    Amount
                  </span>
                </div>

                <div className="scroll max-h-[300px] sm:max-h-[350px] overflow-y-auto">
                  {expenses.map((expense, index) => (
                    <div
                      key={expense._id}
                      className="grid grid-cols-[1.5fr_1.5fr_1.5fr_100px] items-center gap-4 border-b border-slate-100 px-4 py-3 last:border-b-0 transition hover:bg-cyan-50/50 dark:border-slate-800 dark:hover:bg-slate-800/70"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-800 dark:text-slate-100">
                          {expense.description}
                        </p>
                        <p className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">
                          Expense #{index + 1}
                        </p>
                      </div>

                      <div className="flex min-w-0 items-center justify-center gap-2">
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center font-syne rounded-full bg-cyan-100 text-xs font-bold text-cyan-800 dark:bg-cyan-900/70 dark:text-cyan-300">
                          {getPayerName(expense.paidBy).charAt(0).toUpperCase()}
                        </div>
                        <span className="truncate text-sm font-medium text-slate-600 dark:text-slate-300">
                          {getPayerName(expense.paidBy)}
                        </span>
                      </div>

                      <p className="text-center justify-center text-sm flex items-center font-semibold text-slate-800 dark:text-slate-100">
                        <MdOutlineCurrencyRupee className="font-bold" />
                        {formatAmount(expense.amount)}
                      </p>

                      <div className="flex justify-center items-center gap-3 sm:gap-4 w-full">
                        <button
                          type="button"
                          onClick={() => openEditModal(expense)}
                          title="Edit expense"
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-blue-300 transition bg-blue-100 text-blue-600 hover:bg-blue-200 hover:border-blue-400 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-400 dark:hover:bg-blue-900"
                        >
                          <LuPencil size={16} />
                        </button>
                        <LoadingButton
                          type="button"
                          onClick={() => handleDeleteExpense(expense)}
                          title="Delete expense"
                          loading={loading.delete === expense._id}
                          loadingText=""
                          aria-label={`Delete ${expense.description}`}
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg transition bg-rose-200 text-rose-600 border border-rose-200 hover:border-rose-300 dark:bg-rose-950 dark:text-rose-400 dark:border-rose-900 dark:hover:border-rose-700"
                        >
                          <LuTrash2 size={16} />
                        </LoadingButton>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="mt-3 flex flex-col items-center justify-center rounded-2xl border border-dashed border-cyan-200 bg-white p-5 pb-9 text-center dark:border-slate-700 dark:bg-slate-900">
          <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-cyan-50 dark:bg-cyan-950">
            <MdReceiptLong
              size={30}
              className="text-cyan-600 dark:text-cyan-400"
            />
          </div>

          <h3 className="font-syne text-lg font-bold text-slate-800 dark:text-slate-100">
            No expenses yet!
          </h3>

          <p className="mt-2 max-w-sm text-sm text-slate-500 font-roboto dark:text-slate-400">
            Add your first expense to start tracking group spending
          </p>

          <button
            type="button"
            onClick={openAddModal}
            className="mt-5 flex cursor-pointer font-roboto items-center gap-2 rounded-xl bg-cyan-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-cyan-700"
          >
            <FiPlus size={17} />
            Add First Expense
          </button>
        </div>
      )}

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingExpense(null);
          reset();
        }}
        title={editingExpense ? "Edit Expense" : "Add New Expense"}
        description="Enter the expense details and select who paid."
      >
        <form
          onSubmit={handleSubmit(handleExpenseSubmit)}
          className="space-y-4 p-5"
        >
          <TextInput
            label="Expense Description"
            name="description"
            placeholder="e.g. Dinner, Hotel booking"
            register={register}
            rules={{
              required: "Expense description is required",
              validate: (value) =>
                value.trim() !== "" || "Enter a valid description",
            }}
            error={errors.description}
          />

          <TextInput
            label="Amount (₹)"
            name="amount"
            type="number"
            placeholder="Enter amount"
            register={register}
            rules={{
              required: "Amount is required",
              min: {
                value: 1,
                message: "Amount must be greater than zero",
              },
              validate: (value) =>
                Number.isFinite(Number(value)) || "Enter a valid amount",
            }}
            error={errors.amount}
          />

          <div>
            <label
              htmlFor="paidBy"
              className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Paid By
            </label>

            <select
              id="paidBy"
              {...register("paidBy", {
                required: "Please select who paid",
              })}
              className={`w-full cursor-pointer rounded-lg border bg-white px-3 py-2.5 text-sm outline-none transition-colors dark:bg-slate-800 dark:text-slate-100 ${
                errors.paidBy
                  ? "border-rose-500 focus:ring-2 focus:ring-rose-100 dark:focus:ring-rose-950"
                  : "border-slate-300 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-50 dark:border-slate-600 dark:focus:border-cyan-500 dark:focus:ring-cyan-950"
              }`}
              defaultValue=""
            >
              <option value="" disabled>
                Select a member
              </option>

              {people.map((member) => (
                <option key={member} value={member}>
                  {member}
                </option>
              ))}
            </select>

            {errors.paidBy && (
              <p className="mt-1 text-xs text-rose-500">
                {errors.paidBy.message}
              </p>
            )}
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-700">
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                setEditingExpense(null);
                reset();
              }}
              className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:text-white hover:bg-rose-500 dark:border-slate-600 dark:text-slate-300"
            >
              Cancel
            </button>
            <LoadingButton
              type="submit"
              loading={loading.save}
              loadingText={editingExpense ? "Updating..." : "Adding..."}
              disabled={loading.save}
              className="flex cursor-pointer items-center gap-2 rounded-lg bg-cyan-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-700 disabled:opacity-60"
            >
              {editingExpense ? "Update Expense" : "Add Expense"}
            </LoadingButton>
          </div>
        </form>
      </Modal>
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </div>
  );
};

export default GroupExpenses;
