import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

import groupsStore from "../store/groupsStore";
import GroupMembers from "../components/groups/groupMembers";
import GroupExpenses from "../components/groups/groupExpenses";
import GroupOverview from "../components/groups/groupOverview";
import { getExpenses } from "../api/expensesAPI";

import { TailSpin } from "react-loader-spinner";
import { LuUsers } from "react-icons/lu";
import { MdReceiptLong } from "react-icons/md";

const GroupDetails = () => {
  const [activeTab, setActiveTab] = useState("members");
  const [people, setPeople] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { id } = useParams();

  const groups = groupsStore((state) => state.groups);
  const fetchGroups = groupsStore((state) => state.fetchGroups);
  const group = groups.find((item) => String(item._id) === id);

  useEffect(() => {
    const fetchGroupData = async () => {
      try {
        setLoading(true);
        setError("");

        const [, expensesData] = await Promise.all([
          fetchGroups(),
          getExpenses(id),
        ]);
        setExpenses(expensesData.expenses || []);
      } catch (error) {
        setError(
          error.response?.data?.message || "Failed to load group details.",
        );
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
      <div className="min-h-screen flex flex-col justify-center items-center pt-26">
        <TailSpin
          height="45"
          width="45"
          color="#0891b2"
          ariaLabel="loading"
          visible={true}
        />
        <p className="mt-3 text-center font-roboto text-lg md:text-xl text-slate-500">
          Loading your group details...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-sky-50">
        <h2 className="font-syne text-xl font-semibold text-slate-700">
          {error}
        </h2>
      </div>
    );
  }

  if (!group) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cyan-50">
        <h2 className="font-syne text-xl font-semibold text-slate-700">
          Sorry, Group Not Found...!
        </h2>
      </div>
    );
  }

  return (
    <div className="pt-20 pt-21 sm:pt-22 md:pt-23 lg:pt-24 bg-sky-50 min-h-screen px-3 md:px-4 pb-6">
      <div className="mb-3">
        <h1 className="text-2xl font-syne font-semibold text-slate-900">
          Group Overview
        </h1>
        <h3 className="text-sm font-syne font-medium text-slate-500">
          Manage members, track expenses, and keep everyone in sync
        </h3>
      </div>

      <GroupOverview expenses={expenses} />

      {/* Mobile Toggle Buttons */}
      <div className="flex justify-center items-center w-full">
        <div className="flex-1 grid grid-cols-2 gap-2 lg:max-w-2xl xl:max-w-3xl rounded-xl border border-cyan-100 bg-white p-1.5 shadow-sm">
          <button
            type="button"
            onClick={() => setActiveTab("members")}
            className={`flex items-center justify-center gap-2 cursor-pointer rounded-lg py-1 px-3 font-roboto font-medium transition ${
              activeTab === "members"
                ? "bg-cyan-600 text-white shadow-sm"
                : "text-slate-500 hover:bg-cyan-50 hover:text-cyan-700"
            }`}
          >
            <LuUsers className="text-xl xl:text-xl" />
            <span className="sm:hidden text-sm">Members</span>
            <span className="hidden sm:block xl:text-base">
              Members & Shares
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("expenses")}
            className={`flex items-center justify-center gap-2 cursor-pointer p-3 md:p-4 rounded-lg font-inter font-semibold transition ${
              activeTab === "expenses"
                ? "bg-cyan-600 text-white shadow-sm"
                : "text-slate-500 hover:bg-cyan-50 hover:text-cyan-700"
            }`}
          >
            <MdReceiptLong className="text-xl xl:text-xl" />
            <span className="text-sm xl:text-base">Expenses</span>
          </button>
        </div>
      </div>

      {activeTab === "members" ? (
        <GroupMembers
          group={group}
          people={people}
          setPeople={setPeople}
          expenses={expenses}
        />
      ) : (
        <GroupExpenses
          group={group}
          people={people}
          expenses={expenses}
          setExpenses={setExpenses}
        />
      )}
    </div>
  );
};

export default GroupDetails;
