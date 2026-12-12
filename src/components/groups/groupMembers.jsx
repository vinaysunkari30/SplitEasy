import {
  totalSpent,
  formatAmount,
  totalPaid,
  equalShare,
} from "../../utils/index.js";

import { MdOutlineCurrencyRupee } from "react-icons/md";
import { LuWallet, LuUsers } from "react-icons/lu";

const GroupMembers = ({ people, expenses }) => {
  return (
    <>
      <div className="mt-4">
        <div className="mb-3">
          <h2 className="font-syne text-xl font-bold text-slate-900 dark:text-slate-100">
            Group Members & Shares
          </h2>
          <div className="flex justify-between items-center">
            <p className="text-[12px] sm:text-[13px] lg:text-[14px] text-slate-500 font-roboto dark:text-slate-400">
              Track contributions and individual balances
            </p>
            <span className="rounded-full flex items-center gap-1 bg-cyan-100 px-3 py-1 sm:py-1.5 text-xs lg:text-[13px] font-medium font-roboto text-cyan-800 dark:bg-cyan-900/60 dark:text-cyan-300">
              {people.length}{" "}
              <span className="text-[12px] sm:text-xs lg:text-[13px]">
                Members
              </span>
            </span>
          </div>
        </div>

        <div className="mb-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
          <div className="rounded-xl border border-cyan-200 bg-cyan-50 p-3 py-2 sm:py-3 dark:border-cyan-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <p className="text-sm font-roboto font-medium text-slate-600 dark:text-slate-300">
                Total Group Expenses
              </p>
              <div className="rounded-lg bg-amber-100 p-2 dark:bg-amber-900/40">
                <LuWallet
                  size={19}
                  className="text-amber-700 dark:text-amber-400"
                />
              </div>
            </div>
            <p className="font-roboto flex items-center text-lg font-bold text-slate-800 dark:text-white">
              <MdOutlineCurrencyRupee className="font-bold" />
              {formatAmount(totalSpent(expenses))}
            </p>
            <p className="mt-1 text-xs text-slate-500 font-roboto dark:text-slate-400">
              Total amount spent by the group
            </p>
          </div>

          <div className="rounded-xl border border-sky-200 bg-sky-100/50 p-3 py-2 sm:py-3 dark:border-sky-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <p className="text-sm font-roboto font-medium text-slate-600 dark:text-slate-300">
                Equal Share Per Person
              </p>
              <div className="rounded-lg bg-emerald-100 p-2 dark:bg-emerald-900/40">
                <LuUsers
                  size={19}
                  className="text-emerald-700 dark:text-emerald-400"
                />
              </div>
            </div>
            <p className="font-roboto flex items-center text-lg font-bold text-slate-800 dark:text-white">
              <MdOutlineCurrencyRupee className="font-bold" />
              {formatAmount(equalShare(people, expenses))}
            </p>
            <p className="mt-1 font-roboto text-xs text-slate-500 dark:text-slate-400">
              Amount each member needs to contribute
            </p>
          </div>
        </div>

        <div className="mb-2">
          <h1 className="mt-1 mb-1 font-syne text-lg text-slate-900 font-bold dark:text-slate-100">
            Member-wise Expenses
          </h1>
          <p className="text-slate-500 text-xs font-roboto mb-2 dark:text-slate-400">
            Add & Track how much each member has paid
          </p>
        </div>

        <div className="scroll grid max-h-[380px] grid-cols-1 gap-3 overflow-y-auto sm:grid-cols-2 lg:grid-cols-3 py-2">
          {people.map((member, index) => {
            const balance =
              totalPaid(expenses, member) - equalShare(people, expenses);
            return (
              <div
                key={`${member}-${index}`}
                className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition duration-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:hover:border-slate-600 dark:hover:bg-slate-800"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-100 font-syne text-base font-bold text-cyan-800 dark:bg-cyan-900/70 dark:text-cyan-300">
                    {member.charAt(0).toUpperCase()}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-inter text-sm font-semibold text-slate-800 dark:text-slate-100">
                      {member}
                    </h3>
                    <p className="mt-0.5 text-[11px] text-slate-400 dark:text-slate-500">
                      Member {index + 1}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-dashed border-slate-200 pt-2.5 dark:border-slate-700">
                  <span className="text-xs text-slate-700 font-roboto dark:text-slate-300">
                    Total contributed
                  </span>

                  <span className="font-inter text-sm flex items-center font-bold text-slate-800 dark:text-slate-100">
                    <MdOutlineCurrencyRupee className="font-bold" />
                    {formatAmount(totalPaid(expenses, member))}
                  </span>
                </div>

                <div
                  className={`mt-2 flex items-center justify-between rounded-lg px-2.5 py-2 ${
                    balance > 0
                      ? "bg-emerald-50 dark:bg-emerald-950/50"
                      : balance < 0
                        ? "bg-rose-50 dark:bg-rose-950/50"
                        : "bg-slate-100 dark:bg-slate-800"
                  }`}
                >
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    {balance > 0 ? "Owed" : balance < 0 ? "Owes" : "Settled"}
                  </span>

                  <span
                    className={`font-inter flex items-center text-xs font-bold ${
                      balance > 0
                        ? "text-emerald-600 dark:text-emerald-400"
                        : balance < 0
                          ? "text-rose-600 dark:text-rose-400"
                          : "text-slate-500 dark:text-slate-400"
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
    </>
  );
};

export default GroupMembers;
