import groupsStore from "../../store/groupsStore.js";
import { ToastContainer, useToast } from "../common/toast";

import { LuWallet, LuUsers } from "react-icons/lu";
import { MdOutlineCurrencyRupee } from "react-icons/md";


const GroupMembers = ({ group, people, expenses }) => {
  const editGroup = groupsStore((state) => state.editGroup);

  const { addToast, toasts, removeToast } = useToast();

  const totalSpent = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0,
  );

  const equalShare = people.length > 0 ? totalSpent / people.length : 0;

  const formatAmount = (amount) =>
    `${Number(amount).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;

  const handleAddFriend = async (data) => {
    const name = data.name.trim();

    if (people.length >= 6) {
      addToast("Only 6 members allowed per group", "warning");
      reset();
      return;
    }

    const exists = people.some(
      (person) => person.toLowerCase() === name.toLowerCase(),
    );

    if (exists) {
      addToast(`${name} is already in the group`, "info");
      reset();
      return;
    }

    try {
      setLoading(true);

      const updatedMembers = [...people, name];

      await editGroup(group._id, {
        members: updatedMembers,
      });

      addToast(`${name} is added to the group`, "success");
      reset();
    } catch (error) {
      addToast(
        error.response?.data?.message || "Unable to add person",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="mt-4">
        {/* Heading */}
        <div className="mb-3">
          <h2 className="font-syne text-xl font-bold text-slate-900">
            Group Members & Shares
          </h2>
          <div className="flex justify-between items-center">
            <p className="text-[12px] sm:text-[13px] lg:text-[14px] text-slate-500 font-roboto">
              Track contributions and individual balances
            </p>
            <span className="rounded-full flex items-center gap-1 bg-cyan-100 px-3 py-1 sm:py-1.5 text-xs lg:text-[13px] font-semibold text-cyan-800">
              {people.length}{" "}
              <span className="text-[12px] sm:text-xs lg:text-[13px]">
                Members
              </span>
            </span>
          </div>
        </div>

        <div className="mb-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
          {/* Total Expenses */}
          <div className="rounded-xl border border-cyan-200 bg-cyan-50 p-3 py-2 sm:py-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-roboto font-medium text-slate-600">
                Total Group Expenses
              </p>
              <div className="rounded-lg bg-amber-100 p-2">
                <LuWallet size={19} className="text-amber-700" />
              </div>
            </div>

            <p className="font-roboto flex items-center text-lg font-bold text-slate-800">
              <MdOutlineCurrencyRupee className="font-bold" />
              {formatAmount(totalSpent)}
            </p>

            <p className="mt-1 text-xs text-slate-500 font-roboto">
              Total amount spent by the group
            </p>
          </div>

          {/* Equal Share */}
          <div className="rounded-xl border border-sky-200 bg-sky-100/50 p-3 py-2 sm:py-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-roboto font-medium text-slate-600">
                Equal Share Per Person
              </p>
              <div className="rounded-lg bg-emerald-100 p-2">
                <LuUsers size={19} className="text-emerald-700" />
              </div>
            </div>

            <p className="font-roboto flex items-center text-lg font-bold text-slate-800">
              <MdOutlineCurrencyRupee className="font-bold" />
              {formatAmount(equalShare)}
            </p>

            <p className="mt-1 font-roboto text-xs text-slate-500">
              Amount each member needs to contribute
            </p>
          </div>
        </div>

        {/* Members */}
        <div className="mb-2">
          <h1 className="mt-1 mb-1 font-syne text-lg text-slate-900 font-bold">
            Member-wise Expenses
          </h1>
          <p className="text-slate-500 text-xs font-roboto mb-2">
            Add & Track how much each member has paid
          </p>
        </div>

        <div className="scroll grid max-h-[380px] grid-cols-1 gap-3 overflow-y-auto sm:grid-cols-2 lg:grid-cols-3 py-2">
          {people.map((member, index) => {
            const totalPaid = expenses
              .filter((expense) => expense.paidBy === member)
              .reduce((total, expense) => total + Number(expense.amount), 0);

            const balance = totalPaid - equalShare;

            return (
              <div
                key={`${member}-${index}`}
                className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition duration-300 hover:shadow-md"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-100 font-syne text-base font-bold text-cyan-800">
                    {member.charAt(0).toUpperCase()}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-inter text-sm font-semibold text-slate-800">
                      {member}
                    </h3>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      Member {index + 1}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-dashed border-slate-200 pt-2.5">
                  <span className="text-xs text-slate-700 font-roboto">
                    Total contributed
                  </span>

                  <span className="font-inter text-sm flex items-center font-bold text-slate-800">
                    <MdOutlineCurrencyRupee className="font-bold" />
                    {formatAmount(totalPaid)}
                  </span>
                </div>

                <div
                  className={`mt-2 flex items-center justify-between rounded-lg px-2.5 py-2 ${
                    balance > 0
                      ? "bg-emerald-50"
                      : balance < 0
                        ? "bg-rose-50"
                        : "bg-slate-100"
                  }`}
                >
                  <span className="text-xs font-medium text-slate-600">
                    {balance > 0 ? "Owed" : balance < 0 ? "Owes" : "Settled"}
                  </span>

                  <span
                    className={`font-inter flex items-center text-xs font-bold ${
                      balance > 0
                        ? "text-emerald-600"
                        : balance < 0
                          ? "text-rose-600"
                          : "text-slate-500"
                    }`}
                  >
                    <MdOutlineCurrencyRupee className="font-bold" />
                    {formatAmount(Math.abs(balance))}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ToastContainer toasts={toasts} onClose={removeToast} />
    </>
  );
};

export default GroupMembers;
