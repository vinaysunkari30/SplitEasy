import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

import groupsStore from "../store/groupsStore";
import GroupMembers from "../components/groups/groupMembers";
import GroupExpenses from "../components/groups/groupExpenses";
import GroupOverview from "../components/groups/groupOverview";
import GroupSettlements from "../components/groups/groupSettlements";
import { getExpenses } from "../api/expensesApi";
import { getGroupSettlements } from "../api/groupsAPI";
import { ToastContainer, useToast } from "../components/common/toast";

import { TailSpin } from "react-loader-spinner";
import { LuUsers, LuArrowLeftRight } from "react-icons/lu";
import { MdReceiptLong } from "react-icons/md";
import { IoReturnUpBack } from "react-icons/io5";

const GroupDetails = () => {
  const [activeTab, setActiveTab] = useState("members");
  const [people, setPeople] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [settlements, setSettlements] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { id } = useParams();
  const { toasts, addToast, removeToast } = useToast();

  const groups = groupsStore((state) => state.groups);
  const fetchGroups = groupsStore((state) => state.fetchGroups);
  const group = groups.find((item) => String(item._id) === id);

  useEffect(() => {
    const fetchGroupData = async () => {
      try {
        setLoading(true);
        setError("");

        const [, expensesData, settlementsData] = await Promise.all([
          fetchGroups(),
          getExpenses(id),
          getGroupSettlements(id),
        ]);

        setExpenses(expensesData.expenses || []);
        setSettlements(settlementsData);
      } catch (error) {
        addToast("Failed to load group details", "error");
        setError(error.response?.data?.messages);
      } finally {
        setLoading(false);
      }
    };

    fetchGroupData();
  }, [id]);

  useEffect(() => {
    if (group) {
      setPeople(group.members || []);
    }
  }, [group]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center pt-24 px-4 bg-white dark:bg-slate-950">
        <TailSpin
          height="45"
          width="45"
          color="#0891b2"
          ariaLabel="loading"
          visible={true}
        />
        <p className="mt-3 text-center font-roboto text-base sm:text-lg md:text-xl text-slate-500 dark:text-slate-400">
          Getting your group details...
        </p>
      </div>
    );
  }

  if (!group) {
    addToast("Sorry, Group not found...!", "error");
  }

  return (
    <>
      <div className="pt-20 pt-21 sm:pt-22 md:pt-23 lg:pt-24 bg-sky-50 dark:bg-slate-950 min-h-screen px-3 md:px-4 pb-6">
        <div className="mb-4 sm:mb-5">
          <div className="flex justify-between items-center w-full">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-syne font-semibold text-slate-900 dark:text-white">
              Group Overview
            </h1>
            <Link
              to={"/groups"}
              className="dark:text-white text-rose-500 hover:underline hover:text-rose-600 font-ro flex items-center gap-1 sm:gap-2"
            >
              <IoReturnUpBack className="text-lg sm:text-xl lg:text-2xl" />
              <span className="text-xs sm:hidden">back</span>
              <span className="text-xs hidden sm:block lg:text-sm">
                back to groups
              </span>
            </Link>
          </div>
          <h3 className="text-xs sm:text-sm md:text-base font-syne font-medium text-slate-500 dark:text-slate-400 mt-1">
            Manage members, track expenses, and keep everyone in sync
          </h3>
        </div>

        <GroupOverview expenses={expenses} />

        <div className="flex justify-center items-center w-full mt-4 sm:mt-5">
          <div className="w-full grid grid-cols-3 gap-1 sm:gap-2 rounded-xl border border-cyan-100 dark:border-slate-700 bg-white dark:bg-slate-900 py-1.5 px-1 sm:p-1.5 shadow-sm">
            <button
              type="button"
              onClick={() => setActiveTab("members")}
              className={`min-w-0 flex items-center justify-center gap-1 sm:gap-2 cursor-pointer rounded-lg py-2.5 px-1 sm:px-3 md:py-3 font-roboto font-medium transition ${
                activeTab === "members"
                  ? "bg-cyan-600 text-white shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:bg-cyan-50 dark:hover:bg-slate-800 hover:text-cyan-700 dark:hover:text-cyan-400"
              }`}
            >
              <LuUsers className="text-[15px] sm:text-lg shrink-0" />
              <span className="text-[13px] sm:text-sm md:text-[15px] tracking-wide truncate">
                Members
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("expenses")}
              className={`min-w-0 flex items-center justify-center gap-1 sm:gap-2 cursor-pointer rounded-lg py-2.5 px-1 sm:px-3 md:py-3 font-inter font-semibold transition ${
                activeTab === "expenses"
                  ? "bg-cyan-600 text-white shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:bg-cyan-50 dark:hover:bg-slate-800 hover:text-cyan-700 dark:hover:text-cyan-400"
              }`}
            >
              <MdReceiptLong className="text-[15px] sm:text-lg shrink-0" />
              <span className="text-[13px] sm:text-sm md:text-[15px] tracking-wide truncate">
                Expenses
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("settlements")}
              className={`min-w-0 flex items-center justify-center gap-1 sm:gap-2 cursor-pointer rounded-lg py-2.5 px-1 sm:px-3 md:py-3 font-inter font-semibold transition ${
                activeTab === "settlements"
                  ? "bg-cyan-600 text-white shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:bg-cyan-50 dark:hover:bg-slate-800 hover:text-cyan-700 dark:hover:text-cyan-400"
              }`}
            >
              <LuArrowLeftRight className="text-[15px] sm:text-lg shrink-0" />
              <span className="text-[13px] sm:text-sm md:text-[15px] tracking-wide truncate">
                Settle Up
              </span>
            </button>
          </div>
        </div>

        {activeTab === "members" && (
          <div className="mt-4 sm:mt-5">
            <GroupMembers
              group={group}
              people={people}
              setPeople={setPeople}
              expenses={expenses}
            />
          </div>
        )}

        {activeTab === "expenses" && (
          <div className="mt-4 sm:mt-5">
            <GroupExpenses
              group={group}
              people={people}
              expenses={expenses}
              setExpenses={setExpenses}
            />
          </div>
        )}

        {activeTab === "settlements" && settlements && (
          <GroupSettlements settlements={settlements} />
        )}
      </div>
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </>
  );
};

export default GroupDetails;
