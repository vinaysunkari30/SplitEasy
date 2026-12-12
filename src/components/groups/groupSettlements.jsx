import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

import { formatAmount } from "../../utils";

import { LuWallet, LuUsers } from "react-icons/lu";
import { MdOutlineCurrencyRupee } from "react-icons/md";
import { FaArrowRightLong } from "react-icons/fa6";
import { IoIosArrowRoundForward } from "react-icons/io";

import { getGroupSettlements } from "../../api/groupsAPI";
import { TailSpin } from "react-loader-spinner";
import { ToastContainer, useToast } from "../common/toast";

const GroupSettlements = () => {
  const [settlements, setSettlements] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const { toasts, addToast, removeToast } = useToast();

  useEffect(() => {
    const fetchSettlements = async () => {
      try {
        setLoading(true);
        const response = await getGroupSettlements(id);
        setSettlements(response);
      } catch (error) {
        addToast(
          error.response?.data?.message || "Failed to fetch settlements",
          "error",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSettlements();
  }, [id]);

  if (loading || !settlements) {
    return (
      <div className="flex flex-col justify-center items-center pt-24 px-4 bg-white dark:bg-slate-950">
        <TailSpin
          height="45"
          width="45"
          color="#0891b2"
          ariaLabel="loading"
          visible={true}
        />
        <p className="mt-3 text-center font-roboto text-base sm:text-lg md:text-xl text-slate-500 dark:text-slate-400">
          Calculating your settlements...
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="mt-4 sm:mt-5 space-y-4 sm:space-y-5 mx-auto">
        <div className="mb-3">
          <h2 className="font-syne text-xl font-bold text-slate-900 dark:text-slate-100">
            Settlement Summary
          </h2>
          <div className="flex justify-between items-center gap-2">
            <p className="text-[12px] sm:text-[13px] lg:text-[14px] text-slate-500 font-roboto dark:text-slate-400">
              Track who owes and who receives money
            </p>
            <span className="rounded-full flex items-center gap-1 bg-cyan-100 px-3 py-1 sm:py-1.5 text-xs lg:text-[13px] font-semibold text-cyan-800 shrink-0 dark:bg-cyan-900/60 dark:text-cyan-300">
              {settlements?.payments?.length || 0}{" "}
              <span className="text-[12px] sm:text-xs lg:text-[13px]">
                Payments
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
            <p className="font-roboto flex items-center text-lg font-bold text-slate-800 dark:text-slate-100">
              <MdOutlineCurrencyRupee className="font-bold" />
              {formatAmount(settlements.total)}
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
            <p className="font-roboto flex items-center text-lg font-bold text-slate-800 dark:text-slate-100">
              <MdOutlineCurrencyRupee className="font-bold" />
              {formatAmount(settlements.sharePerPerson)}
            </p>
            <p className="mt-1 font-roboto text-xs text-slate-500 dark:text-slate-400">
              Amount each member needs to contribute
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-cyan-100 p-3 sm:p-4 shadow-sm dark:bg-slate-900 dark:border-slate-700">
          <div className="mb-4">
            <h2 className="text-lg sm:text-lg md:text-xl font-syne font-semibold text-slate-900 dark:text-slate-100">
              Member Balances
            </h2>
            <p className="text-[12px] font-roboto sm:text-sm text-slate-500 mt-0.5 dark:text-slate-400">
              Check who needs to pay and who should receive money
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2 overflow-y-auto h-52 sm:h-full scroll">
            {settlements.balances.map((member) => (
              <div
                key={member.name}
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 bg-slate-50 p-3 sm:p-4 min-w-0 dark:border-slate-700 dark:bg-slate-800"
              >
                <p className="font-medium font-roboto text-sm sm:text-[14.5px] lg:text-base text-slate-700 break-words min-w-0 dark:text-slate-200">
                  {member.name}
                </p>
                <div className="text-right shrink-0">
                  <p
                    className={`text-sm sm:text-[14.5px] lg:text-[15px] font-medium font-roboto ${
                      member.balance > 0
                        ? "text-green-600 dark:text-emerald-400"
                        : member.balance < 0
                          ? "text-red-500 dark:text-rose-400"
                          : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {member.balance > 0 ? "+" : member.balance < 0 ? "-" : ""}₹
                    {Math.abs(member.balance.toFixed(2))}
                  </p>
                  <p className="text-[10.5px] font-roboto sm:text-[11px] lg:text-[11.5px] text-slate-500 mt-0.5 dark:text-slate-400">
                    {member.balance > 0
                      ? "Should receive"
                      : member.balance < 0
                        ? "Needs to pay"
                        : "Settled"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-cyan-100 p-3 sm:p-4 shadow-sm dark:bg-slate-900 dark:border-slate-700">
          <div className="mb-4">
            <h2 className="text-lg sm:text-lg md:text-xl font-syne font-semibold text-slate-900 dark:text-slate-100">
              Payment Instructions
            </h2>
            <p className="text-[12px] font-roboto sm:text-sm text-slate-500 mt-0.5 dark:text-slate-400">
              Follow these payments to settle all group expenses
            </p>
          </div>
          {settlements.payments.length === 0 ? (
            <div className="text-center py-6 sm:py-8 rounded-lg bg-green-50 border border-green-100 dark:bg-emerald-950/40 dark:border-emerald-900">
              <p className="text-sm sm:text-base text-green-600 font-medium dark:text-emerald-400">
                Everyone is settled! No payments required
              </p>
            </div>
          ) : (
            <div className="space-y-2.5 sm:space-y-3 overflow-y-auto max-h-[250px] sm:max-h-[290px] lg:max-h-[390px] scroll">
              {settlements.payments.map((payment, index) => (
                <div
                  key={`${payment.from}-${payment.to}-${index}`}
                  className="flex flex-col xs:flex-row xs:items-center justify-between gap-2 sm:gap-3 rounded-xl bg-sky-50 border border-cyan-100 p-1 dark:bg-slate-800 dark:border-slate-700"
                >
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-cyan-100 bg-white p-3 sm:p-4 dark:bg-slate-900 dark:border-slate-700">
                    <div className="flex-1 min-w-0 flex flex-col justify-center">
                      <p className="font-medium font-roboto text-sm sm:text-[15px] lg:text-base text-slate-800 break-words dark:text-slate-100">
                        {payment.from}
                      </p>
                      <p className="text-[10.5px] sm:text-[11px] font-roboto text-rose-500 font-medium tracking-wide mb-1">
                        Pays
                      </p>
                    </div>

                    <div className="flex flex-col items-center justify-center shrink-0">
                      <p className="font-roboto font-medium text-sm sm:text-[15px] text-cyan-800 dark:text-cyan-300">
                        ₹{Math.abs(payment.amount.toFixed(2))}
                      </p>
                      <IoIosArrowRoundForward className="text-slate-800 text-xl font-bold md:hidden dark:text-slate-300" />
                      <FaArrowRightLong
                        size={16}
                        className="hidden md:block text-slate-700 text-xl dark:text-slate-300"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-center items-end">
                      <p className="font-medium font-roboto text-sm sm:text-[15px] lg:text-base text-slate-800 break-words dark:text-slate-100">
                        {payment.to}
                      </p>
                      <p className="text-[10.5px] sm:text-[11px] text-green-600 font-roboto tracking-wide mb-1 dark:text-emerald-400">
                        Recieves
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </>
  );
};

export default GroupSettlements;
