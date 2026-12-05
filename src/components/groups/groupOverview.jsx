import { useParams } from "react-router-dom";

import groupsStore from "../../store/groupsStore.js";

import { LuUsers, LuWallet, LuCalendarDays } from "react-icons/lu";
import { MdReceiptLong, MdOutlineCurrencyRupee } from "react-icons/md";

const GroupOverview = ({ expenses = [] }) => {
  const { id } = useParams();

  const groups = groupsStore((state) => state.groups);

  const group = groups.find((item) => String(item._id) === id);

  if (!group) return null;

  const totalSpent = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0,
  );

  const formattedDate = group.createdAt
    ? new Date(group.createdAt).toLocaleDateString("en-GB")
    : "N/A";

  const formatAmount = (amount) =>
    Number(amount).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });

  return (
    <>
      {/* Mobile View */}
      <div className="mb-5 group overflow-hidden rounded-2xl border border-cyan-100 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:hidden">
        <div className="relative">
          <img
            src={group.imageUrl}
            alt={group.name}
            className="h-36 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-44"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-amber-950/70 via-transparent to-black/10 transition-transform duration-500 group-hover:scale-105" />

          <span className="absolute right-3 top-3 rounded-full bg-cyan-50 px-3 py-1 font-syne text-xs font-semibold text-cyan-700">
            {group.category}
          </span>
          <h2 className="absolute bottom-3 left-4 right-4 truncate font-syne text-xl font-bold text-white drop-shadow-lg sm:text-2xl">
            {group.name}
          </h2>
        </div>

        <div className="p-3 sm:p-4">
          <p className="text-xs font-inter font-semibold uppercase tracking-wider text-cyan-700">
            Group Overview
          </p>
          <h3 className="mt-1 font-syne text-lg font-bold text-slate-900">
            Your Group Details
          </h3>

          <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
            {/* Members */}
            <div className="rounded-xl border border-cyan-100 bg-cyan-50 p-2.5 sm:p-3">
              <div className="flex items-center gap-1.5">
                <LuUsers size={17} className="shrink-0 text-emerald-600" />
                <span className="text-xs font-medium text-slate-600">
                  Members
                </span>
              </div>

              <p className="mt-2 font-roboto text-xl font-bold text-slate-800">
                {group.members.length}
              </p>
            </div>

            {/* Expenses */}
            <div className="sm:block hidden rounded-xl border border-sky-100 bg-sky-50 p-2.5 sm:p-3">
              <div className="flex items-center gap-1.5">
                <MdReceiptLong size={18} className="shrink-0 text-sky-600" />
                <span className="text-xs font-medium text-slate-600">
                  Expenses
                </span>
              </div>

              <p className="mt-2 font-roboto text-xl font-bold text-slate-800">
                {expenses.length}
              </p>
            </div>

            {/* Total Spent */}
            <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-2.5 sm:p-3">
              <div className="flex items-center gap-1.5">
                <LuWallet size={17} className="shrink-0 text-amber-600" />
                <span className="text-xs font-medium text-slate-600">
                  Total Spent
                </span>
              </div>

              <p className="mt-2 break-words font-roboto flex items-center text-lg font-bold text-slate-800">
                <MdOutlineCurrencyRupee className="text-base font-bold" />
                {formatAmount(totalSpent)}
              </p>
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between gap-2 border-t border-dashed border-slate-200 pt-2">
            <div className="flex items-center gap-2">
              <LuCalendarDays size={15} className="text-cyan-600" />
              <span className="text-xs font-roboto font-medium text-slate-500">
                Created on
              </span>
            </div>

            <span className="font-roboto text-xs font-semibold text-slate-500 sm:text-sm">
              {formattedDate}
            </span>
          </div>
        </div>
      </div>

      {/* Desktop view */}
      <div className="mb-5 group hidden rounded-2xl border border-cyan-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:block">
        <div className="flex">
          <div className="relative w-2/8 shrink-0 lg:w-1/3">
            <img
              src={group.imageUrl}
              alt={group.name}
              className="h-full min-h-52 w-full rounded-l-2xl object-cover transition-transform duration-500 group-hover:scale-105"
            />

            <div className="absolute inset-0 rounded-l-2xl transition-transform duration-500 bg-gradient-to-t from-amber-950/70 via-transparent to-black/10 group-hover:scale-105" />

            <span className="absolute left-3 top-3 rounded-full bg-cyan-50 px-3 py-1 font-syne text-xs font-semibold text-cyan-700">
              {group.category}
            </span>
            <h2 className="absolute bottom-3 left-3 right-3 font-syne text-xl font-bold text-white drop-shadow-lg lg:text-2xl">
              {group.name}
            </h2>
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-between p-4 lg:p-5">
            <div>
              <p className="text-xs font-inter font-semibold uppercase tracking-wider text-cyan-700">
                Group Overview
              </p>
              <h3 className="mt-1 font-syne text-lg font-bold text-slate-900">
                Your Group Details
              </h3>

              <div className="mt-4 grid grid-cols-3 gap-2">
                {/* Members */}
                <div className="rounded-xl border border-cyan-100 bg-cyan-50 p-3">
                  <div className="flex items-center gap-1.5">
                    <LuUsers size={17} className="shrink-0 text-emerald-600" />
                    <span className="text-xs font-medium text-slate-600">
                      Members
                    </span>
                  </div>

                  <p className="mt-2 font-roboto text-xl font-bold text-slate-800">
                    {group.members.length}
                  </p>
                </div>

                {/* Expense Count */}
                <div className="rounded-xl border border-sky-100 bg-sky-50 p-3">
                  <div className="flex items-center gap-1.5">
                    <MdReceiptLong
                      size={18}
                      className="shrink-0 text-sky-600"
                    />
                    <span className="text-xs font-medium text-slate-600">
                      Expenses
                    </span>
                  </div>

                  <p className="mt-2 font-roboto text-xl font-bold text-slate-800">
                    {expenses.length}
                  </p>
                </div>

                {/* Total Spent */}
                <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-3">
                  <div className="flex items-center gap-1.5">
                    <LuWallet size={17} className="shrink-0 text-amber-600" />
                    <span className="text-xs font-medium text-slate-600">
                      Total Spent
                    </span>
                  </div>

                  <p className="mt-2 break-words font-roboto flex items-center text-lg font-bold text-slate-800 lg:text-xl">
                    <MdOutlineCurrencyRupee className="text-base font-bold" />
                    {formatAmount(totalSpent)}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-dashed border-slate-200 pt-3">
              <div className="flex items-center gap-2">
                <LuCalendarDays size={16} className="text-cyan-600" />
                <span className="text-sm font-roboto text-slate-500">
                  Created on
                </span>
              </div>

              <span className="text-sm font-semibold text-slate-500">
                {formattedDate}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default GroupOverview;
