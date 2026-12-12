import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";

import groupsStore from "../store/groupsStore";
import TextInput from "../components/common/textInput";
import Group from "../components/groups/group";
import Modal from "../components/common/modal";
import LoadingButton from "../components/common/loadingButton";
import { ToastContainer, useToast } from "../components/common/toast";

import { TailSpin } from "react-loader-spinner";
import { LuUsers } from "react-icons/lu";
import { FiPlus } from "react-icons/fi";
import { IoClose } from "react-icons/io5";

const Groups = () => {
  const groups = groupsStore((state) => state.groups);
  const loading = groupsStore((state) => state.loading);
  const fetchGroups = groupsStore((state) => state.fetchGroups);
  const addGroup = groupsStore((state) => state.addGroup);
  const [openMenuId, setOpenMenuId] = useState(null);
  const { toasts, addToast, removeToast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [members, setMembers] = useState([]);
  const [memberName, setMemberName] = useState("");

  useEffect(() => {
    const loadGroups = async () => {
      try {
        await fetchGroups();
      } catch (error) {
        addToast(
          error.response?.data?.message || "Failed to load groups",
          "error",
        );
      }
    };

    loadGroups();
  }, [fetchGroups]);

  const addMember = () => {
    const name = memberName.trim();

    if (!name) return;

    if (members.some((member) => member.toLowerCase() === name.toLowerCase())) {
      addToast("Member already exists", "warning");
      setMemberName("");
      return;
    }

    setMembers((prev) => [...prev, name]);
    setMemberName("");
  };

  const removeMember = (name) => {
    setMembers((prev) => prev.filter((member) => member !== name));
  };

  const onSubmit = async (data) => {
    const validMembers = members.filter((member) => member.trim() !== "");

    if (validMembers.length < 2) {
      addToast("Please add at least 2 friends", "warning");
      return;
    }

    const newGroup = {
      name: data.groupName.trim(),
      category: data.category.trim(),
      members: validMembers,
      imageUrl: data.imageUrl.trim(),
    };

    try {
      await addGroup(newGroup);

      addToast(`${newGroup.name} group created successfully!`, "success");

      setMembers([]);
      reset();
      setIsModalOpen(false);
    } catch (error) {
      addToast(
        error.response?.data?.message || "Failed to create group",
        "error",
      );
    }
  };

  return (
    <>
      <section className="bg-slate-50 dark:bg-slate-950 min-h-screen pt-21 sm:pt-22 md:pt-23 lg:pt-24 px-3 md:px-4 pb-5">
        <div className="flex justify-between items-center gap-3 w-full rounded-full mb-1.5">
          <div className="flex items-center gap-2">
            <span className="rounded-xl bg-cyan-500 p-2 md:p-3 text-white">
              <LuUsers className="text-lg md:text-xl" />
            </span>

            <h1 className="font-roboto font-bold text-cyan-700 dark:text-cyan-400 sm:text-lg md:text-xl">
              My Groups
            </h1>
            {groups.length > 0 && (
              <span className="text-amber-700 dark:text-amber-300 bg-amber-100 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 text-sm md:text-base md:h-6 md:w-6 font-roboto font-medium h-5 w-5 rounded-full flex justify-center">
                {groups.length}
              </span>
            )}
          </div>

          {groups.length > 0 ? (
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex justify-center items-center gap-1 cursor-pointer tracking-wide font-syne font-medium px-2 pr-3 py-1 md:py-2 text-white bg-cyan-600 hover:bg-cyan-700 rounded-3xl transition active:scale-85"
            >
              <FiPlus size={20} className="font-bold" /> New{" "}
              <span className="hidden md:block"> Group</span>
            </button>
          ) : (
            ""
          )}
        </div>

        <div className="h-[1px] border border-slate-200 dark:border-slate-700 rounded-full w-full"></div>
        
        {loading ? (
          <div className="h-[70vh] flex flex-col justify-center items-center">
            <TailSpin
              height="45"
              width="45"
              color="#0891b2"
              ariaLabel="loading"
              visible={true}
            />
            <p className="mt-2.5 text-center font-roboto text-lg md:text-xl text-slate-500 dark:text-slate-400">
              Getting your groups...
            </p>
          </div>
        ) : groups.length === 0 ? (
          <div className="h-[60vh] flex flex-col justify-center items-center gap-3">
            <h1 className="font-roboto text-base md:text-lg text-center text-slate-700 dark:text-slate-200 font-medium">
              Sorry, No Groups Found
            </h1>

            <button
              onClick={() => setIsModalOpen(true)}
              className="flex justify-center items-center gap-1 cursor-pointer tracking-wide font-syne font-medium px-2 pr-3 py-2 md:py-2 text-white bg-cyan-600 hover:bg-cyan-700 rounded-3xl transition active:scale-85"
            >
              <FiPlus size={20} className="font-bold" />
              <span> New Group</span>
            </button>
          </div>
        ) : (
          <ul className="mt-2 w-full grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {groups.map((group) => (
              <Group
                key={group._id}
                groupData={group}
                openMenuId={openMenuId}
                setOpenMenuId={setOpenMenuId}
                addToast={addToast}
              />
            ))}
          </ul>
        )}
      </section>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Group"
        description="Create a group and add your friends."
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-2 px-2.5">
          <TextInput
            label="Group Name"
            name="groupName"
            placeholder="e.g. Goa Trip 2026"
            register={register}
            rules={{
              required: "Group name is required",
              minLength: {
                value: 3,
                message: "Minimum 3 characters required",
              },
            }}
            error={errors.groupName}
          />

          <TextInput
            label="Category"
            name="category"
            placeholder="Category"
            register={register}
            rules={{
              required: "Category is required",
            }}
            error={errors.category}
          />

          <TextInput
            label="Image Url"
            name="imageUrl"
            placeholder="Image Url"
            register={register}
            rules={{
              required: "Url is required",
            }}
            error={errors.imageUrl}
          />

          <div>
            <label className="font-roboto text-sm font-medium text-slate-700 dark:text-slate-300">
              Friends (2-6 members)
            </label>

            <div className="mt-1">
              <div className="flex flex-wrap gap-2 mb-3">
                {members.map((member) => (
                  <div
                    key={member}
                    className="flex items-center gap-2 rounded-full border border-cyan-200 dark:border-cyan-800 bg-cyan-50 dark:bg-cyan-950 px-3 py-1.5 text-xs font-medium text-cyan-800 dark:text-cyan-300"
                  >
                    <span>{member}</span>
                    <button
                      type="button"
                      onClick={() => removeMember(member)}
                      className="cursor-pointer text-cyan-600 dark:text-cyan-400 transition hover:text-rose-600 dark:hover:text-rose-400"
                    >
                      <IoClose size={15} />
                    </button>
                  </div>
                ))}
              </div>

              {members.length === 6 ? (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950 px-3 py-2">
                  <LuUsers
                    className="shrink-0 text-emerald-600 dark:text-emerald-400"
                    size={18}
                  />
                  <div>
                    <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      Group is full!
                    </p>
                    <p className="text-[10px] text-emerald-600 dark:text-emerald-400">
                      You've added the maximum of 6 members.
                    </p>
                  </div>
                  <span className="ml-auto rounded-full bg-emerald-100 dark:bg-emerald-900 px-2 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    6/6
                  </span>
                </div>
              ) : (
                <div className="flex gap-3 mb-1">
                  <input
                    type="text"
                    value={memberName}
                    onChange={(e) => setMemberName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addMember();
                      }
                    }}
                    placeholder="Enter friend's name"
                    className="flex-2 border-b border-slate-400 dark:border-slate-600 p-2 pb-1 font-roboto text-sm text-slate-800 dark:text-slate-100 bg-transparent placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none transition focus:border-cyan-600"
                  />

                  <button
                    type="button"
                    onClick={addMember}
                    disabled={!memberName.trim() || members.length >= 6}
                    className="flex items-center gap-1 cursor-pointer rounded-lg bg-cyan-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <FiPlus size={16} />
                    Add
                  </button>
                </div>
              )}

              {members.length === 6 ? (
                ""
              ) : (
                <p className="text-[11px] ml-1 font-roboto text-slate-500 dark:text-slate-400">
                  Enter name and Press Enter or Add button
                </p>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3 pb-5 pt-2 md:pt-3">
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                reset();
              }}
              className="cursor-pointer rounded-lg border border-slate-300 dark:border-slate-600 px-3 py-1.5 font-roboto text-sm text-slate-600 dark:text-slate-300 transition hover:bg-rose-500 hover:text-white md:py-2"
            >
              Cancel
            </button>

            <LoadingButton
              type="submit"
              loading={loading}
              loadingText="Creating..."
              disabled={loading}
              className="cursor-pointer rounded-lg bg-cyan-600 px-3 py-2 font-roboto text-sm text-white transition hover:bg-cyan-700 md:py-2"
            >
              Create Group
            </LoadingButton>
          </div>
        </form>
      </Modal>

      <ToastContainer toasts={toasts} onClose={removeToast} />
    </>
  );
};

export default Groups;
