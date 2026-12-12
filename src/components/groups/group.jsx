// import { useState, useEffect, useRef } from "react";
// import { Link } from "react-router-dom";
// import { useForm } from "react-hook-form";

// import groupsStore from "../../store/groupsStore";
// import Modal from "../common/modal";
// import TextInput from "../common/textInput";
// import LoadingButton from "../common/loadingButton";

// import { FiPlus } from "react-icons/fi";
// import { IoClose } from "react-icons/io5";
// import {
//   LuEllipsisVertical,
//   LuPencil,
//   LuTrash2,
//   LuUsers,
// } from "react-icons/lu";

// const Group = ({ groupData, openMenuId, setOpenMenuId, addToast }) => {
//   const editGroup = groupsStore((state) => state.editGroup);
//   const removeGroup = groupsStore((state) => state.removeGroup);
//   const showMenu = openMenuId === groupData._id;

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [loading, setLoading] = useState({
//     edit: false,
//     deleteId: null,
//   });
//   const [editingGroup, setEditingGroup] = useState(null);
//   const [groupMembers, setGroupMembers] = useState([]);
//   const [memberName, setMemberName] = useState("");
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     reset,
//   } = useForm();

//   const { _id, name, imageUrl, category, members, createdAt } = groupData;

//   const desktopMenuRef = useRef(null);
//   const mobileMenuRef = useRef(null);

//   useEffect(() => {
//     if (!showMenu) return;
//     const handleOutsideClick = (event) => {
//       const clickedInsideDesktop = desktopMenuRef.current?.contains(
//         event.target,
//       );
//       const clickedInsideMobile = mobileMenuRef.current?.contains(event.target);
//       if (!clickedInsideDesktop && !clickedInsideMobile) {
//         setOpenMenuId(null);
//       }
//     };
//     document.addEventListener("pointerdown", handleOutsideClick);
//     return () => {
//       document.removeEventListener("pointerdown", handleOutsideClick);
//     };
//   }, [showMenu, setOpenMenuId]);

//   const addMember = () => {
//     const name = memberName.trim();
//     if (!name) return;

//     if (
//       groupMembers.some((member) => member.toLowerCase() === name.toLowerCase())
//     ) {
//       addToast("Member already exists", "warning");
//       setMemberName("");
//       return;
//     }

//     setGroupMembers((prev) => [...prev, name]);
//     setMemberName("");
//   };

//   const removeMember = (name) => {
//     setGroupMembers((prev) => prev.filter((member) => member !== name));
//   };

//   const openEditModal = (group) => {
//     setEditingGroup(group);
//     setGroupMembers(group.members);
//     reset({
//       groupName: group.name,
//       category: group.category,
//       imageUrl: group.imageUrl,
//       members: group.members,
//     });

//     setIsModalOpen(true);
//   };

//   const handleGroupEdit = async (data) => {
//     if (groupMembers.length < 2 || groupMembers.length > 6) {
//       addToast("Group must have 2 to 6 members", "warning");
//       return;
//     }

//     try {
//       setLoading((prev) => ({ ...prev, edit: true }));
//       const updatedGroup = {
//         name: data.groupName.trim(),
//         category: data.category.trim(),
//         imageUrl: data.imageUrl.trim(),
//         members: groupMembers,
//       };
//       await editGroup(editingGroup._id, updatedGroup);
//       addToast("Group updated successfully!", "success");
//       setIsModalOpen(false);
//       setEditingGroup(null);
//       reset();
//       setGroupMembers([]);
//     } catch (error) {
//       addToast(
//         error.response?.data?.message || "Failed to update group",
//         "error",
//       );
//     } finally {
//       setLoading((prev) => ({ ...prev, edit: false }));
//     }
//   };

//   const handleDeleteGroup = async (group) => {
//     try {
//       setLoading((prev) => ({ ...prev, deleteId: group._id }));
//       await removeGroup(group._id);
//       setOpenMenuId(null);
//       addToast(`${group.name} deleted successfully`, "success");
//     } catch (error) {
//       addToast(
//         error.response?.data?.message || "Unable to delete group",
//         "error",
//       );
//     } finally {
//       setLoading((prev) => ({ ...prev, deleteId: null }));
//     }
//   };

//   // const getTotalExpense = () => {
//   //   return (
//   //     expenses?.reduce(
//   //       (total, expense) => total + Number(expense.amount),
//   //       0,
//   //     ) || 0
//   //   );
//   // };

//   // const formatAmount = (amount) =>
//   //   `${Number(amount).toLocaleString("en-IN", {
//   //     maximumFractionDigits: 2,
//   //   })}`;

//   const formattedDate = createdAt
//     ? new Date(createdAt).toLocaleDateString("en-GB")
//     : "";

//   const menuButtons = (menuRef, group) => {
//     return (
//       <div className="relative z-50" ref={menuRef}>
//         <button
//           type="button"
//           onClick={(e) => {
//             e.preventDefault();
//             e.stopPropagation();

//             setOpenMenuId((prev) =>
//               prev === groupData._id ? null : groupData._id,
//             );
//           }}
//           className="rounded-md py-1 px-[0.8px] cursor-pointer text-slate-700 transition hover:bg-white"
//         >
//           <LuEllipsisVertical size={17} />
//         </button>

//         {showMenu && (
//           <div
//             onClick={(e) => {
//               e.preventDefault();
//               e.stopPropagation();
//             }}
//             className="absolute right-0 top-9 z-50 rounded-xl w-40 sm:w-45 p-3 border border-slate-200 bg-white shadow-lg"
//           >
//             <button
//               type="button"
//               onClick={(e) => {
//                 e.preventDefault();
//                 e.stopPropagation();
//                 setOpenMenuId(null);
//                 openEditModal(groupData);
//               }}
//               className="flex mb-2 w-full cursor-pointer justify-center items-center gap-2 rounded-md px-3 py-2 border text-sm text-blue-600 font-roboto bg-blue-100 hover:bg-blue-600 hover:text-white sm:text-[14.5px]"
//             >
//               <LuPencil size={15} />
//               Edit
//             </button>
//             <LoadingButton
//               type="submit"
//               loading={loading.deleteId === group._id}
//               loadingText="Deleting..."
//               disabled={loading.deleteId === group._id}
//               onClick={(e) => {
//                 e.preventDefault();
//                 e.stopPropagation();
//                 handleDeleteGroup(group);
//               }}
//               className="flex w-full cursor-pointer justify-center items-center gap-2 rounded-md px-3 py-2 border text-sm bg-rose-500 font-roboto hover:bg-rose-600 text-white sm:text-[14.5px]"
//             >
//               <LuTrash2 size={15} />
//               Delete
//             </LoadingButton>
//           </div>
//         )}
//       </div>
//     );
//   };

//   return (
//     <>
//       <Link to={`/groups/${_id}`}>
//         {/* Desktop and tablet card */}
//         <li
//           className={`relative hidden sm:block cursor-pointer w-full bg-white rounded-xl shadow border border-cyan-100 transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 hover:border-cyan-300 hover:bg-cyan-100/20 ${
//             showMenu ? "z-30" : "z-0"
//           }`}
//         >
//           <img
//             className="rounded-t-xl object-cover aspect-[4/2] w-full"
//             src={imageUrl || null}
//             alt={name}
//           />
//           {/* <div className="flex justify-around items-center">
//             <span className="absolute flex items-center top-3 left-3 bg-cyan-50 text-cyan-700 border border-cyan-200 text-xs rounded-full font-roboto font-semibold px-2 py-1 max-w-22 truncate">
//               {category}
//             </span>
//           </div> */}
//           <div className="flex justify-between items-center w-full px-2.5 py-2">
//             <div className="w-full">
//               <div className="flex justify-between items-center">
//                 <h1 className="text-slate-800/98 font-roboto font-medium text-[15px] truncate sm:w-50">
//                   {name}
//                 </h1>
//                 {menuButtons(desktopMenuRef, groupData)}
//               </div>
//               <div className="flex justify-between items-center w-full">
//                 <span className="flex items-center text-sm text-slate-500 rounded-full font-roboto font-medium max-w-22 truncate">
//                   {category}
//                 </span>
//                 {/* <span className="flex items-center text-emerald-600 font-roboto font-medium text-[15px] truncate w-30">
//                   <MdOutlineCurrencyRupee className="text-[14px] font-bold" />
//                   {formatAmount(getTotalExpense())}
//                   <span className="text-[14px] text-slate-700 ml-1">Spent</span>
//                 </span> */}
//                 <p className="text-[12px] md:text-[12px] font-roboto font-medium text-slate-400">
//                   {formattedDate}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </li>

//         {/* Mobile card */}
//         <li
//           className={`sm:hidden relative w-full bg-white/80 custom-rounded shadow border border-cyan-100 transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 hover:border-cyan-200 hover:bg-cyan-100/20 ${
//             showMenu ? "z-30" : "z-0"
//           }`}
//         >
//           <div className="flex pr-1">
//             <img
//               className="rounded-l-full object-cover self-start w-17 h-15"
//               src={imageUrl || null}
//               alt={name}
//             />
//             <div className="w-full py-0.5 px-2 flex flex-col justify-center gap-1">
//               <div className="flex justify-between items-center">
//                 <h1 className="text-slate-800/95 font-roboto font-medium text-[15px] truncate w-32">
//                   {name}
//                 </h1>
//                 {menuButtons(mobileMenuRef, groupData)}
//               </div>
//               <div className="flex justify-between items-end">
//                 <p className="text-slate-700 font-syne font-medium text-[14.5px] truncate w-28">
//                   {category}
//                 </p>
//                 <p className="text-xs font-roboto font-medium text-slate-500/80">
//                   {formattedDate}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </li>
//       </Link>

//       {/* Modal */}
//       <Modal
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         title="Edit Group"
//         description="Update your group details and members."
//       >
//         <form
//           onSubmit={handleSubmit(handleGroupEdit)}
//           className="space-y-2 px-2.5"
//         >
//           <TextInput
//             label="Group Name"
//             name="groupName"
//             placeholder="e.g. Goa Trip 2026"
//             register={register}
//             rules={{
//               required: "Group name is required",
//               minLength: {
//                 value: 3,
//                 message: "Minimum 3 characters required",
//               },
//             }}
//             error={errors.groupName}
//           />
//           <TextInput
//             label="Category"
//             name="category"
//             placeholder="Category"
//             register={register}
//             rules={{
//               required: "Category is required",
//             }}
//             error={errors.category}
//           />
//           <TextInput
//             label="Image Url"
//             name="imageUrl"
//             placeholder="Image Url"
//             register={register}
//             rules={{
//               required: "Url is required",
//             }}
//             error={errors.imageUrl}
//           />
//           <div>
//             <label className="font-roboto text-sm font-medium text-slate-700">
//               Friends (2-6 members)
//             </label>
//             <div className="mt-1">
//               <div className="flex flex-wrap gap-2 mb-3">
//                 {groupMembers.map((member) => (
//                   <div
//                     key={member}
//                     className="flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1.5 text-xs font-medium text-cyan-800"
//                   >
//                     <span>{member}</span>
//                     <button
//                       type="button"
//                       onClick={() => removeMember(member)}
//                       className="cursor-pointer text-cyan-600 transition hover:text-rose-600"
//                     >
//                       <IoClose size={15} />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//               {groupMembers.length === 6 ? (
//                 <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2">
//                   <LuUsers className="shrink-0 text-emerald-600" size={18} />
//                   <div>
//                     <p className="text-xs font-semibold text-emerald-700">
//                       Group is full!
//                     </p>
//                     <p className="text-[10px] text-emerald-600">
//                       You've added the maximum of 6 members.
//                     </p>
//                   </div>
//                   <span className="ml-auto rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700">
//                     6/6
//                   </span>
//                 </div>
//               ) : (
//                 <div className="flex gap-2 mb-1">
//                   <input
//                     type="text"
//                     value={memberName}
//                     onChange={(e) => setMemberName(e.target.value)}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter") {
//                         e.preventDefault();
//                         addMember();
//                       }
//                     }}
//                     placeholder="Enter friend's name"
//                     className="flex-1 border-b border-slate-400 p-2 pb-1 font-roboto text-sm text-slate-800 outline-none transition focus:border-cyan-600"
//                   />
//                   <button
//                     type="button"
//                     onClick={addMember}
//                     disabled={!memberName.trim() || groupMembers.length >= 6}
//                     className="flex items-center gap-1 cursor-pointer rounded-lg bg-cyan-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-50"
//                   >
//                     <FiPlus size={16} />
//                     Add
//                   </button>
//                 </div>
//               )}
//               {groupMembers.length !== 6 && (
//                 <p className="text-[11px] ml-1 font-roboto text-slate-500">
//                   Enter name and Press Enter or Add button
//                 </p>
//               )}
//             </div>
//           </div>
//           <div className="flex justify-end gap-3 pb-5 pt-2 md:pt-3">
//             <button
//               type="button"
//               onClick={() => {
//                 setIsModalOpen(false);
//                 reset();
//               }}
//               className="cursor-pointer rounded-lg border border-slate-300 px-3 py-1.5 font-roboto text-sm text-slate-600 transition hover:bg-rose-500 hover:text-white md:py-2"
//             >
//               Cancel
//             </button>
//             <LoadingButton
//               type="submit"
//               loading={loading.edit}
//               loadingText="Updating..."
//               disabled={loading.edit}
//               className="cursor-pointer rounded-lg bg-cyan-600 px-3 py-1.5 font-roboto text-sm text-white transition hover:bg-cyan-700 md:py-2"
//             >
//               Update Group
//             </LoadingButton>
//           </div>
//         </form>
//       </Modal>
//     </>
//   );
// };

// export default Group;

// import { useState, useEffect, useRef } from "react";
// import { Link } from "react-router-dom";
// import { useForm } from "react-hook-form";

// import groupsStore from "../../store/groupsStore";
// import { getExpenses } from "../../api/expensesApi";
// import { getGroupSettlements } from "../../api/groupsAPI";

// import Modal from "../common/modal";
// import TextInput from "../common/textInput";
// import LoadingButton from "../common/loadingButton";

// import { FiPlus } from "react-icons/fi";
// import { IoClose } from "react-icons/io5";
// import {
//   LuEllipsisVertical,
//   LuPencil,
//   LuTrash2,
//   LuUsers,
// } from "react-icons/lu";

// const Group = ({ groupData, openMenuId, setOpenMenuId, addToast }) => {
//   const editGroup = groupsStore((state) => state.editGroup);
//   const removeGroup = groupsStore((state) => state.removeGroup);
//   const showMenu = openMenuId === groupData._id;

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [loading, setLoading] = useState({
//     edit: false,
//     deleteId: null,
//   });
//   const [editingGroup, setEditingGroup] = useState(null);
//   const [groupMembers, setGroupMembers] = useState([]);
//   const [memberName, setMemberName] = useState("");
//   const [groupExpenses, setGroupExpenses] = useState([]);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     reset,
//   } = useForm();

//   const { _id, name, imageUrl, category, members, createdAt } = groupData;

//   const desktopMenuRef = useRef(null);
//   const mobileMenuRef = useRef(null);

//   useEffect(() => {
//     const fetchGroupData = async () => {
//       try {
//         const expensesResponse = await getExpenses(_id);

//         setGroupExpenses(expensesResponse.expenses || []);
//       } catch (error) {
//         addToast(
//           error.response?.data?.message || "Failed to load group data",
//           "error",
//         );
//       }
//     };

//     fetchGroupData();
//   }, [_id]);

//   const totalSpent = groupExpenses.reduce(
//     (total, expense) => total + Number(expense.amount),
//     0,
//   );

//   const formatAmount = (amount) =>
//     Number(amount).toLocaleString("en-IN", {
//       maximumFractionDigits: 2,
//     });

//   useEffect(() => {
//     if (!showMenu) return;

//     const handleOutsideClick = (event) => {
//       const clickedInsideDesktop = desktopMenuRef.current?.contains(
//         event.target,
//       );
//       const clickedInsideMobile = mobileMenuRef.current?.contains(event.target);

//       if (!clickedInsideDesktop && !clickedInsideMobile) {
//         setOpenMenuId(null);
//       }
//     };

//     document.addEventListener("pointerdown", handleOutsideClick);

//     return () => {
//       document.removeEventListener("pointerdown", handleOutsideClick);
//     };
//   }, [showMenu, setOpenMenuId]);

//   const addMember = () => {
//     const name = memberName.trim();

//     if (!name) return;

//     if (
//       groupMembers.some((member) => member.toLowerCase() === name.toLowerCase())
//     ) {
//       addToast("Member already exists", "warning");
//       setMemberName("");
//       return;
//     }

//     setGroupMembers((prev) => [...prev, name]);
//     setMemberName("");
//   };

//   const removeMember = (name) => {
//     const equalShare =
//       editingGroup.members.length > 0
//         ? totalSpent / editingGroup.members.length
//         : 0;

//     const paid = groupExpenses
//       .filter((expense) => expense.paidBy === name)
//       .reduce((total, expense) => total + Number(expense.amount), 0);

//     const balance = Number((paid - equalShare).toFixed(2));

//     // if (balance < -0.01) {
//     //   addToast(
//     //     `${name} owes ₹${formatAmount(Math.abs(balance))}. Settle the amount before removing`,
//     //     "error",
//     //   );
//     //   return;
//     // }

//     // if (balance > 0.01) {
//     //   addToast(
//     //     `${name} is owed ₹${formatAmount(balance)}. Settle the amount before removing`,
//     //     "error",
//     //   );
//     //   return;
//     // }

//     if (balance < -0.01) {
//       addToast(
//         `${name} pays ₹${formatAmount(Math.abs(balance))}. Settle the amount before removing`,
//         "error",
//       );
//       return;
//     }

//     if (balance > 0.01) {
//       addToast(
//         `${name} receives ₹${formatAmount(balance)}. Settle the amount before removing`,
//         "error",
//       );
//       return;
//     }

//     setGroupMembers((prev) => prev.filter((member) => member !== name));
//   };

//   // const removeMember = (name) => {
//   //   const memberBalance = settlements.balances.find(
//   //     (member) => member.name === name,
//   //   );

//   //   if (!memberBalance) {
//   //     addToast("Unable to find member balance", "error");
//   //     return;
//   //   }

//   //   const balance = memberBalance.balance;

//   //   if (balance < -0.01) {
//   //     addToast(
//   //       `${name} owes ₹${formatAmount(Math.abs(balance))}. Settle the amount before removing`,
//   //       "error",
//   //     );
//   //     return;
//   //   }

//   //   if (balance > 0.01) {
//   //     addToast(
//   //       `${name} is owed ₹${formatAmount(balance)}. Settle the amount before removing`,
//   //       "error",
//   //     );
//   //     return;
//   //   }

//   //   setGroupMembers((prev) => prev.filter((member) => member !== name));
//   // };

//   const openEditModal = (group) => {
//     setEditingGroup(group);
//     setGroupMembers(group.members);

//     reset({
//       groupName: group.name,
//       category: group.category,
//       imageUrl: group.imageUrl,
//       members: group.members,
//     });

//     setIsModalOpen(true);
//   };

//   const handleGroupEdit = async (data) => {
//     if (groupMembers.length < 2 || groupMembers.length > 6) {
//       addToast("Group must have 2 to 6 members", "warning");
//       return;
//     }

//     try {
//       setLoading((prev) => ({ ...prev, edit: true }));

//       const updatedGroup = {
//         name: data.groupName.trim(),
//         category: data.category.trim(),
//         imageUrl: data.imageUrl.trim(),
//         members: groupMembers,
//       };

//       await editGroup(editingGroup._id, updatedGroup);

//       addToast("Group updated successfully!", "success");
//       setIsModalOpen(false);
//       setEditingGroup(null);
//       reset();
//       setGroupMembers([]);
//     } catch (error) {
//       addToast(
//         error.response?.data?.message || "Failed to update group",
//         "error",
//       );
//     } finally {
//       setLoading((prev) => ({ ...prev, edit: false }));
//     }
//   };

//   const handleDeleteGroup = async (group) => {
//     try {
//       setLoading((prev) => ({ ...prev, deleteId: group._id }));

//       await removeGroup(group._id);

//       setOpenMenuId(null);
//       addToast(`${group.name} deleted successfully`, "success");
//     } catch (error) {
//       addToast(
//         error.response?.data?.message || "Unable to delete group",
//         "error",
//       );
//     } finally {
//       setLoading((prev) => ({ ...prev, deleteId: null }));
//     }
//   };

//   const formattedDate = createdAt
//     ? new Date(createdAt).toLocaleDateString("en-GB")
//     : "";

//   const menuButtons = (menuRef, group) => {
//     return (
//       <div className="relative z-50" ref={menuRef}>
//         <button
//           type="button"
//           onClick={(e) => {
//             e.preventDefault();
//             e.stopPropagation();

//             setOpenMenuId((prev) =>
//               prev === groupData._id ? null : groupData._id,
//             );
//           }}
//           className="rounded-md py-1 px-[0.8px] cursor-pointer text-slate-700 transition hover:bg-white"
//         >
//           <LuEllipsisVertical size={17} />
//         </button>

//         {showMenu && (
//           <div
//             onClick={(e) => {
//               e.preventDefault();
//               e.stopPropagation();
//             }}
//             className="absolute right-0 top-9 z-50 rounded-xl w-40 sm:w-45 p-3 border border-slate-200 bg-white shadow-lg"
//           >
//             <button
//               type="button"
//               onClick={(e) => {
//                 e.preventDefault();
//                 e.stopPropagation();
//                 setOpenMenuId(null);
//                 openEditModal(groupData);
//               }}
//               className="flex mb-2 w-full cursor-pointer justify-center items-center gap-2 rounded-md px-3 py-2 border text-sm text-blue-600 font-roboto bg-blue-100 hover:bg-blue-600 hover:text-white sm:text-[14.5px]"
//             >
//               <LuPencil size={15} />
//               Edit
//             </button>

//             <LoadingButton
//               type="submit"
//               loading={loading.deleteId === group._id}
//               loadingText="Deleting..."
//               disabled={loading.deleteId === group._id}
//               onClick={(e) => {
//                 e.preventDefault();
//                 e.stopPropagation();
//                 handleDeleteGroup(group);
//               }}
//               className="flex w-full cursor-pointer justify-center items-center gap-2 rounded-md px-3 py-2 border text-sm bg-rose-500 font-roboto hover:bg-rose-600 text-white sm:text-[14.5px]"
//             >
//               <LuTrash2 size={15} />
//               Delete
//             </LoadingButton>
//           </div>
//         )}
//       </div>
//     );
//   };

//   return (
//     <>
//       <Link to={`/groups/${_id}`}>
//         {/* Desktop and tablet card */}
//         <li
//           className={`relative hidden sm:block cursor-pointer w-full bg-white rounded-xl shadow border border-cyan-100 transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 hover:border-cyan-300 hover:bg-cyan-100/20 ${
//             showMenu ? "z-30" : "z-0"
//           }`}
//         >
//           <img
//             className="rounded-t-xl object-cover aspect-[4/2] w-full"
//             src={imageUrl || null}
//             alt={name}
//           />

//           <div className="flex justify-around items-center">
//             <span className="absolute flex items-center top-3 left-3 bg-cyan-50 text-cyan-700 border border-cyan-200 text-xs rounded-full font-roboto font-semibold px-2 py-1 max-w-22 truncate">
//               {category}
//             </span>
//           </div>

//           <div className="flex justify-between items-center w-full px-2.5 py-2">
//             <div className="w-full">
//               <div className="flex justify-between items-center">
//                 <h1 className="text-slate-800/98 font-roboto font-medium text-[15px] truncate sm:w-50">
//                   {name}
//                 </h1>
//                 {menuButtons(desktopMenuRef, groupData)}
//               </div>

//               <div className="flex justify-between items-center w-full">
//                 <span className="flex items-center text-emerald-600 font-roboto font-medium text-[15px] truncate w-30">
//                   ₹{formatAmount(totalSpent)}
//                   <span className="text-[14px] text-slate-700 ml-1">Spent</span>
//                 </span>

//                 <p className="text-[12px] md:text-[12px] font-roboto font-medium text-slate-400">
//                   {formattedDate}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </li>

//         {/* Mobile card */}
//         <li
//           className={`sm:hidden relative w-full bg-white/80 custom-rounded shadow border border-cyan-100 transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 hover:border-cyan-200 hover:bg-cyan-100/20 ${
//             showMenu ? "z-30" : "z-0"
//           }`}
//         >
//           <div className="flex pr-1">
//             <img
//               className="rounded-l-full object-cover self-start w-17 h-15"
//               src={imageUrl || null}
//               alt={name}
//             />

//             <div className="w-full py-0.5 px-2 flex flex-col justify-center gap-1">
//               <div className="flex justify-between items-center">
//                 <h1 className="text-slate-800/95 font-roboto font-medium text-[15px] truncate w-32">
//                   {name}
//                 </h1>
//                 {menuButtons(mobileMenuRef, groupData)}
//               </div>

//               <div className="flex justify-between items-end">
//                 <p className="text-slate-700 font-syne font-medium text-[14.5px] truncate w-28">
//                   {category}
//                 </p>
//                 <p className="text-xs font-roboto font-medium text-slate-500/80">
//                   {formattedDate}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </li>
//       </Link>

//       {/* Modal */}
//       <Modal
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         title="Edit Group"
//         description="Update your group details and members."
//       >
//         <form
//           onSubmit={handleSubmit(handleGroupEdit)}
//           className="space-y-2 px-2.5"
//         >
//           <TextInput
//             label="Group Name"
//             name="groupName"
//             placeholder="e.g. Goa Trip 2026"
//             register={register}
//             rules={{
//               required: "Group name is required",
//               minLength: {
//                 value: 3,
//                 message: "Minimum 3 characters required",
//               },
//             }}
//             error={errors.groupName}
//           />

//           <TextInput
//             label="Category"
//             name="category"
//             placeholder="Category"
//             register={register}
//             rules={{
//               required: "Category is required",
//             }}
//             error={errors.category}
//           />

//           <TextInput
//             label="Image Url"
//             name="imageUrl"
//             placeholder="Image Url"
//             register={register}
//             rules={{
//               required: "Url is required",
//             }}
//             error={errors.imageUrl}
//           />

//           <div>
//             <label className="font-roboto text-sm font-medium text-slate-700">
//               Friends (2-6 members)
//             </label>

//             <div className="mt-1">
//               <div className="flex flex-wrap gap-2 mb-3">
//                 {groupMembers.map((member) => (
//                   <div
//                     key={member}
//                     className="flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1.5 text-xs font-medium text-cyan-800"
//                   >
//                     <span>{member}</span>

//                     <button
//                       type="button"
//                       onClick={() => removeMember(member)}
//                       className="cursor-pointer text-cyan-600 transition hover:text-rose-600"
//                     >
//                       <IoClose size={15} />
//                     </button>
//                   </div>
//                 ))}
//               </div>

//               {groupMembers.length === 6 ? (
//                 <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2">
//                   <LuUsers className="shrink-0 text-emerald-600" size={18} />

//                   <div>
//                     <p className="text-xs font-semibold text-emerald-700">
//                       Group is full!
//                     </p>
//                     <p className="text-[10px] text-emerald-600">
//                       You've added the maximum of 6 members.
//                     </p>
//                   </div>

//                   <span className="ml-auto rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700">
//                     6/6
//                   </span>
//                 </div>
//               ) : (
//                 <div className="flex gap-2 mb-1">
//                   <input
//                     type="text"
//                     value={memberName}
//                     onChange={(e) => setMemberName(e.target.value)}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter") {
//                         e.preventDefault();
//                         addMember();
//                       }
//                     }}
//                     placeholder="Enter friend's name"
//                     className="flex-1 border-b border-slate-400 p-2 pb-1 font-roboto text-sm text-slate-800 outline-none transition focus:border-cyan-600"
//                   />

//                   <button
//                     type="button"
//                     onClick={addMember}
//                     disabled={!memberName.trim() || groupMembers.length >= 6}
//                     className="flex items-center gap-1 cursor-pointer rounded-lg bg-cyan-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-50"
//                   >
//                     <FiPlus size={16} />
//                     Add
//                   </button>
//                 </div>
//               )}

//               {groupMembers.length !== 6 && (
//                 <p className="text-[11px] ml-1 font-roboto text-slate-500">
//                   Enter name and Press Enter or Add button
//                 </p>
//               )}
//             </div>
//           </div>

//           <div className="flex justify-end gap-3 pb-5 pt-2 md:pt-3">
//             <button
//               type="button"
//               onClick={() => {
//                 setIsModalOpen(false);
//                 reset();
//               }}
//               className="cursor-pointer rounded-lg border border-slate-300 px-3 py-1.5 font-roboto text-sm text-slate-600 transition hover:bg-rose-500 hover:text-white md:py-2"
//             >
//               Cancel
//             </button>

//             <LoadingButton
//               type="submit"
//               loading={loading.edit}
//               loadingText="Updating..."
//               disabled={loading.edit}
//               className="cursor-pointer rounded-lg bg-cyan-600 px-3 py-1.5 font-roboto text-sm text-white transition hover:bg-cyan-700 md:py-2"
//             >
//               Update Group
//             </LoadingButton>
//           </div>
//         </form>
//       </Modal>
//     </>
//   );
// };

// export default Group;

// import { useState, useEffect, useRef } from "react";
// import { Link } from "react-router-dom";
// import { useForm } from "react-hook-form";

// import groupsStore from "../../store/groupsStore";
// import { getExpenses } from "../../api/expensesApi";

// import Modal from "../common/modal";
// import TextInput from "../common/textInput";
// import LoadingButton from "../common/loadingButton";
// import { formatAmount, formattedDate, totalSpent } from "../../utils";

// import { FiPlus } from "react-icons/fi";
// import { IoClose } from "react-icons/io5";
// import {
//   LuEllipsisVertical,
//   LuPencil,
//   LuTrash2,
//   LuUsers,
// } from "react-icons/lu";

// const Group = ({ groupData, openMenuId, setOpenMenuId, addToast }) => {
//   const { _id, name, imageUrl, category, members, createdAt } = groupData;
//   const editGroup = groupsStore((state) => state.editGroup);
//   const removeGroup = groupsStore((state) => state.removeGroup);
//   // const expenses = expensesStore((state) => state.expenses);
//   // const getAllExpenses = expensesStore((state) => state.getAllExpenses);
//   const [groupExpenses, setGroupExpenses] = useState([]);

//   const showMenu = openMenuId === groupData._id;

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [loading, setLoading] = useState({
//     edit: false,
//     deleteId: null,
//   });
//   const [editingGroup, setEditingGroup] = useState(null);
//   const [groupMembers, setGroupMembers] = useState([]);
//   const [memberName, setMemberName] = useState("");

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     reset,
//   } = useForm();

//   const desktopMenuRef = useRef(null);
//   const mobileMenuRef = useRef(null);

//   useEffect(() => {
//     const fetchExpenses = async () => {
//       try {
//         const response = await getExpenses(_id);
//         setGroupExpenses(response.expenses);
//       } catch (error) {
//         addToast(
//           error.response?.data?.message || "Failed to load group data",
//           "error",
//         );
//       }
//     };

//     fetchExpenses();
//   }, [_id]);

//   // const totalSpent = groupExpenses.reduce(
//   //   (total, expense) => total + Number(expense.amount),
//   //   0,
//   // );

//   useEffect(() => {
//     if (!showMenu) return;

//     const handleOutsideClick = (event) => {
//       const clickedInsideDesktop = desktopMenuRef.current?.contains(
//         event.target,
//       );
//       const clickedInsideMobile = mobileMenuRef.current?.contains(event.target);

//       if (!clickedInsideDesktop && !clickedInsideMobile) {
//         setOpenMenuId(null);
//       }
//     };

//     document.addEventListener("pointerdown", handleOutsideClick);

//     return () => {
//       document.removeEventListener("pointerdown", handleOutsideClick);
//     };
//   }, [showMenu, setOpenMenuId]);

//   const addMember = () => {
//     const name = memberName.trim();

//     if (!name) return;

//     if (
//       groupMembers.some((member) => member.toLowerCase() === name.toLowerCase())
//     ) {
//       addToast("Member already exists", "warning");
//       setMemberName("");
//       return;
//     }

//     setGroupMembers((prev) => [...prev, name]);
//     setMemberName("");
//   };

//   const removeMember = (name) => {
//     const equalShare =
//       editingGroup.members.length > 0
//         ? totalSpent(groupExpenses) / editingGroup.members.length
//         : 0;

//     const paid = groupExpenses
//       .filter((expense) => expense.paidBy === name)
//       .reduce((total, expense) => total + Number(expense.amount), 0);
//     console.log(paid)

//     const balance = Number((paid - equalShare).toFixed(2));

//     if (balance < -0.01) {
//       addToast(
//         `${name} needs to pay ₹${formatAmount(Math.abs(balance))} before removing`,
//         "error",
//       );
//       return;
//     }

//     if (balance > 0.01) {
//       addToast(
//         `${name} should receive ₹${formatAmount(Math.abs(balance))} before removing`,
//         "error",
//       );
//       return;
//     }

//     setGroupMembers((prev) => prev.filter((member) => member !== name));
//   };

//   // const removeMember = (name) => {
//   //   const memberBalance = settlements.balances.find(
//   //     (member) => member.name === name,
//   //   );

//   //   if (!memberBalance) {
//   //     addToast("Unable to find member balance", "error");
//   //     return;
//   //   }

//   //   const balance = memberBalance.balance;

//   //   if (balance < -0.01) {
//   //     addToast(
//   //       `${name} owes ₹${formatAmount(Math.abs(balance))}. Settle the amount before removing`,
//   //       "error",
//   //     );
//   //     return;
//   //   }

//   //   if (balance > 0.01) {
//   //     addToast(
//   //       `${name} is owed ₹${formatAmount(balance)}. Settle the amount before removing`,
//   //       "error",
//   //     );
//   //     return;
//   //   }

//   //   setGroupMembers((prev) => prev.filter((member) => member !== name));
//   // };

//   const openEditModal = (group) => {
//     setEditingGroup(group);
//     setGroupMembers(group.members);

//     reset({
//       groupName: group.name,
//       category: group.category,
//       imageUrl: group.imageUrl,
//       members: group.members,
//     });

//     setIsModalOpen(true);
//   };

//   const handleGroupEdit = async (data) => {
//     if (groupMembers.length < 2 || groupMembers.length > 6) {
//       addToast("Group must have 2 to 6 members", "warning");
//       return;
//     }

//     try {
//       setLoading((prev) => ({ ...prev, edit: true }));

//       const updatedGroup = {
//         name: data.groupName.trim(),
//         category: data.category.trim(),
//         imageUrl: data.imageUrl.trim(),
//         members: groupMembers,
//       };

//       await editGroup(editingGroup._id, updatedGroup);

//       addToast("Group updated successfully!", "success");
//       setIsModalOpen(false);
//       setEditingGroup(null);
//       reset();
//       setGroupMembers([]);
//     } catch (error) {
//       addToast(
//         error.response?.data?.message || "Failed to update group",
//         "error",
//       );
//     } finally {
//       setLoading((prev) => ({ ...prev, edit: false }));
//     }
//   };

//   const handleDeleteGroup = async (group) => {
//     try {
//       setLoading((prev) => ({ ...prev, deleteId: group._id }));

//       await removeGroup(group._id);

//       setOpenMenuId(null);
//       addToast(`${group.name} deleted successfully`, "success");
//     } catch (error) {
//       addToast(
//         error.response?.data?.message || "Unable to delete group",
//         "error",
//       );
//     } finally {
//       setLoading((prev) => ({ ...prev, deleteId: null }));
//     }
//   };

//   const menuButtons = (menuRef, group) => {
//     return (
//       <div className="relative z-50" ref={menuRef}>
//         <button
//           type="button"
//           onClick={(e) => {
//             e.preventDefault();
//             e.stopPropagation();

//             setOpenMenuId((prev) =>
//               prev === groupData._id ? null : groupData._id,
//             );
//           }}
//           className="rounded-md py-1 px-[0.8px] cursor-pointer text-slate-700 transition hover:bg-white"
//         >
//           <LuEllipsisVertical size={17} />
//         </button>

//         {showMenu && (
//           <div
//             onClick={(e) => {
//               e.preventDefault();
//               e.stopPropagation();
//             }}
//             className="absolute right-0 top-9 z-50 rounded-xl w-40 sm:w-45 p-3 border border-slate-200 bg-white shadow-lg"
//           >
//             <button
//               type="button"
//               onClick={(e) => {
//                 e.preventDefault();
//                 e.stopPropagation();
//                 setOpenMenuId(null);
//                 openEditModal(groupData);
//               }}
//               className="flex mb-2 w-full cursor-pointer justify-center items-center gap-2 rounded-md px-3 py-2 border text-sm text-blue-600 font-roboto bg-blue-100 hover:bg-blue-600 hover:text-white sm:text-[14.5px]"
//             >
//               <LuPencil size={15} />
//               Edit
//             </button>

//             <LoadingButton
//               type="submit"
//               loading={loading.deleteId === group._id}
//               loadingText="Deleting..."
//               disabled={loading.deleteId === group._id}
//               onClick={(e) => {
//                 e.preventDefault();
//                 e.stopPropagation();
//                 handleDeleteGroup(group);
//               }}
//               className="flex w-full cursor-pointer justify-center items-center gap-2 rounded-md px-3 py-2 border text-sm bg-rose-500 font-roboto hover:bg-rose-600 text-white sm:text-[14.5px]"
//             >
//               <LuTrash2 size={15} />
//               Delete
//             </LoadingButton>
//           </div>
//         )}
//       </div>
//     );
//   };

//   return (
//     <>
//       <Link to={`/groups/${_id}`}>
//         {/* Desktop and tablet card */}
//         <li
//           className={`relative hidden sm:block cursor-pointer w-full bg-white rounded-xl shadow border border-cyan-100 transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 hover:border-cyan-300 hover:bg-cyan-100/20 ${
//             showMenu ? "z-30" : "z-0"
//           }`}
//         >
//           <img
//             className="rounded-t-xl object-cover aspect-[4/2] w-full"
//             src={imageUrl || null}
//             alt={name}
//           />

//           <div className="flex justify-between items-center w-full px-2.5 py-2">
//             <div className="w-full">
//               <div className="flex justify-between items-center">
//                 <h1 className="text-slate-800/98 font-roboto font-medium text-[15px] truncate sm:w-50">
//                   {name}
//                 </h1>
//                 {menuButtons(desktopMenuRef, groupData)}
//               </div>

//               <div className="flex justify-between items-center w-full">
//                 <div className="flex justify-around items-center">
//                   <span className="flex items-center bg-cyan-50 text-cyan-700 text-xs rounded-full font-roboto font-semibold px-2 py-1 max-w-22 truncate">
//                     {category}
//                   </span>
//                 </div>
//                 <p className="text-[12px] md:text-[12px] font-roboto font-medium text-slate-400">
//                   {formattedDate(createdAt)}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </li>

//         {/* Mobile card */}
//         <li
//           className={`sm:hidden relative w-full bg-white/80 custom-rounded shadow border border-cyan-100 transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 hover:border-cyan-200 hover:bg-cyan-100/20 ${
//             showMenu ? "z-30" : "z-0"
//           }`}
//         >
//           <div className="flex pr-1">
//             <img
//               className="rounded-l-full object-cover self-start w-17 h-15"
//               src={imageUrl || null}
//               alt={name}
//             />

//             <div className="w-full py-0.5 px-2 flex flex-col justify-center gap-1">
//               <div className="flex justify-between items-center">
//                 <h1 className="text-slate-800/95 font-roboto font-medium text-[15px] truncate w-32">
//                   {name}
//                 </h1>
//                 {menuButtons(mobileMenuRef, groupData)}
//               </div>

//               <div className="flex justify-between items-end">
//                 <p className="text-slate-700 font-syne font-medium text-[14.5px] truncate w-28">
//                   {category}
//                 </p>
//                 {/* <div className="flex justify-around items-center">
//                   <span className="flex items-center bg-cyan-50 text-cyan-700 text-xs rounded-full font-roboto font-semibold px-2 py-1 max-w-22 truncate">
//                     {category}
//                   </span>
//                 </div> */}
//                 <p className="text-xs font-roboto font-medium text-slate-500/80">
//                   {formattedDate(createdAt)}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </li>
//       </Link>

//       {/* Modal */}
//       <Modal
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         title="Edit Group"
//         description="Update your group details and members."
//       >
//         <form
//           onSubmit={handleSubmit(handleGroupEdit)}
//           className="space-y-2 px-2.5"
//         >
//           <TextInput
//             label="Group Name"
//             name="groupName"
//             placeholder="e.g. Goa Trip 2026"
//             register={register}
//             rules={{
//               required: "Group name is required",
//               minLength: {
//                 value: 3,
//                 message: "Minimum 3 characters required",
//               },
//             }}
//             error={errors.groupName}
//           />

//           <TextInput
//             label="Category"
//             name="category"
//             placeholder="Category"
//             register={register}
//             rules={{
//               required: "Category is required",
//             }}
//             error={errors.category}
//           />

//           <TextInput
//             label="Image Url"
//             name="imageUrl"
//             placeholder="Image Url"
//             register={register}
//             rules={{
//               required: "Url is required",
//             }}
//             error={errors.imageUrl}
//           />

//           <div>
//             <label className="font-roboto text-sm font-medium text-slate-700">
//               Friends (2-6 members)
//             </label>

//             <div className="mt-1">
//               <div className="flex flex-wrap gap-2 mb-3">
//                 {groupMembers.map((member) => (
//                   <div
//                     key={member}
//                     className="flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1.5 text-xs font-medium text-cyan-800"
//                   >
//                     <span>{member}</span>

//                     <button
//                       type="button"
//                       onClick={() => removeMember(member)}
//                       className="cursor-pointer text-cyan-600 transition hover:text-rose-600"
//                     >
//                       <IoClose size={15} />
//                     </button>
//                   </div>
//                 ))}
//               </div>

//               {groupMembers.length === 6 ? (
//                 <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2">
//                   <LuUsers className="shrink-0 text-emerald-600" size={18} />

//                   <div>
//                     <p className="text-xs font-semibold text-emerald-700">
//                       Group is full!
//                     </p>
//                     <p className="text-[10px] text-emerald-600">
//                       You've added the maximum of 6 members.
//                     </p>
//                   </div>

//                   <span className="ml-auto rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700">
//                     6/6
//                   </span>
//                 </div>
//               ) : (
//                 <div className="flex gap-2 mb-1">
//                   <input
//                     type="text"
//                     value={memberName}
//                     onChange={(e) => setMemberName(e.target.value)}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter") {
//                         e.preventDefault();
//                         addMember();
//                       }
//                     }}
//                     placeholder="Enter friend's name"
//                     className="flex-1 border-b border-slate-400 p-2 pb-1 font-roboto text-sm text-slate-800 outline-none transition focus:border-cyan-600"
//                   />

//                   <button
//                     type="button"
//                     onClick={addMember}
//                     disabled={!memberName.trim() || groupMembers.length >= 6}
//                     className="flex items-center gap-1 cursor-pointer rounded-lg bg-cyan-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-50"
//                   >
//                     <FiPlus size={16} />
//                     Add
//                   </button>
//                 </div>
//               )}

//               {groupMembers.length !== 6 && (
//                 <p className="text-[11px] ml-1 font-roboto text-slate-500">
//                   Enter name and Press Enter or Add button
//                 </p>
//               )}
//             </div>
//           </div>

//           <div className="flex justify-end gap-3 pb-5 pt-2 md:pt-3">
//             <button
//               type="button"
//               onClick={() => {
//                 setIsModalOpen(false);
//                 reset();
//               }}
//               className="cursor-pointer rounded-lg border border-slate-300 px-3 py-1.5 font-roboto text-sm text-slate-600 transition hover:bg-rose-500 hover:text-white md:py-2"
//             >
//               Cancel
//             </button>

//             <LoadingButton
//               type="submit"
//               loading={loading.edit}
//               loadingText="Updating..."
//               disabled={loading.edit}
//               className="cursor-pointer rounded-lg bg-cyan-600 px-3 py-1.5 font-roboto text-sm text-white transition hover:bg-cyan-700 md:py-2"
//             >
//               Update Group
//             </LoadingButton>
//           </div>
//         </form>
//       </Modal>
//     </>
//   );
// };

// export default Group;

import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";

import groupsStore from "../../store/groupsStore";
import { getExpenses } from "../../api/expensesApi";

import Modal from "../common/modal";
import TextInput from "../common/textInput";
import LoadingButton from "../common/loadingButton";
import { formatAmount, formattedDate, totalSpent } from "../../utils";

import { FiPlus } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import {
  LuEllipsisVertical,
  LuPencil,
  LuTrash2,
  LuUsers,
} from "react-icons/lu";

const Group = ({ groupData, openMenuId, setOpenMenuId, addToast }) => {
  const { _id, name, imageUrl, category, members, createdAt } = groupData;
  const editGroup = groupsStore((state) => state.editGroup);
  const removeGroup = groupsStore((state) => state.removeGroup);
  const [groupExpenses, setGroupExpenses] = useState([]);

  const showMenu = openMenuId === groupData._id;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState({
    edit: false,
    deleteId: null,
  });
  const [editingGroup, setEditingGroup] = useState(null);
  const [groupMembers, setGroupMembers] = useState([]);
  const [memberName, setMemberName] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const desktopMenuRef = useRef(null);
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const response = await getExpenses(_id);
        setGroupExpenses(response.expenses);
      } catch (error) {
        addToast(
          error.response?.data?.message || "Failed to load group data",
          "error",
        );
      }
    };

    fetchExpenses();
  }, [_id]);

  useEffect(() => {
    if (!showMenu) return;

    const handleOutsideClick = (event) => {
      const clickedInsideDesktop = desktopMenuRef.current?.contains(
        event.target,
      );
      const clickedInsideMobile = mobileMenuRef.current?.contains(event.target);

      if (!clickedInsideDesktop && !clickedInsideMobile) {
        setOpenMenuId(null);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [showMenu, setOpenMenuId]);

  const addMember = () => {
    const name = memberName.trim();

    if (!name) return;

    if (
      groupMembers.some((member) => member.toLowerCase() === name.toLowerCase())
    ) {
      addToast("Member already exists", "warning");
      setMemberName("");
      return;
    }

    setGroupMembers((prev) => [...prev, name]);
    setMemberName("");
  };

  const removeMember = (name) => {
    const equalShare =
      editingGroup.members.length > 0
        ? totalSpent(groupExpenses) / editingGroup.members.length
        : 0;

    const paid = groupExpenses
      .filter((expense) => expense.paidBy === name)
      .reduce((total, expense) => total + Number(expense.amount), 0);

    const balance = Number((paid - equalShare).toFixed(2));

    if (balance < -0.01) {
      addToast(
        `${name} needs to pay ₹${formatAmount(Math.abs(balance))} before removing`,
        "error",
      );
      return;
    }

    if (balance > 0.01) {
      addToast(
        `${name} should receive ₹${formatAmount(Math.abs(balance))} before removing`,
        "error",
      );
      return;
    }

    setGroupMembers((prev) => prev.filter((member) => member !== name));
  };

  const openEditModal = (group) => {
    setEditingGroup(group);
    setGroupMembers(group.members);

    reset({
      groupName: group.name,
      category: group.category,
      imageUrl: group.imageUrl,
      members: group.members,
    });

    setIsModalOpen(true);
  };

  const handleGroupEdit = async (data) => {
    if (groupMembers.length < 2 || groupMembers.length > 6) {
      addToast("Group must have 2 to 6 members", "warning");
      return;
    }

    try {
      setLoading((prev) => ({ ...prev, edit: true }));

      const updatedGroup = {
        name: data.groupName.trim(),
        category: data.category.trim(),
        imageUrl: data.imageUrl.trim(),
        members: groupMembers,
      };

      await editGroup(editingGroup._id, updatedGroup);

      addToast("Group updated successfully!", "success");
      setIsModalOpen(false);
      setEditingGroup(null);
      reset();
      setGroupMembers([]);
    } catch (error) {
      addToast(
        error.response?.data?.message || "Failed to update group",
        "error",
      );
    } finally {
      setLoading((prev) => ({ ...prev, edit: false }));
    }
  };

  const handleDeleteGroup = async (group) => {
    try {
      setLoading((prev) => ({ ...prev, deleteId: group._id }));

      await removeGroup(group._id);

      setOpenMenuId(null);
      addToast(`${group.name} group deleted successfully`, "success");
    } catch (error) {
      addToast(
        error.response?.data?.message || "Unable to delete group",
        "error",
      );
    } finally {
      setLoading((prev) => ({ ...prev, deleteId: null }));
    }
  };

  const menuButtons = (menuRef, group) => {
    return (
      <div className="relative z-50" ref={menuRef}>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();

            setOpenMenuId((prev) =>
              prev === groupData._id ? null : groupData._id,
            );
          }}
          className="rounded-md py-1 px-[0.8px] cursor-pointer text-slate-700 dark:text-slate-300 transition hover:bg-white dark:hover:bg-slate-700"
        >
          <LuEllipsisVertical size={17} />
        </button>

        {showMenu && (
          <div
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            className="absolute right-0 top-9 z-50 rounded-xl w-40 sm:w-45 p-3 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg"
          >
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setOpenMenuId(null);
                openEditModal(groupData);
              }}
              className="flex mb-2 w-full cursor-pointer justify-center items-center gap-2 rounded-md px-3 py-2 border text-sm text-blue-600 dark:text-blue-300 font-roboto bg-blue-100 dark:bg-blue-950 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-700 sm:text-[14.5px]"
            >
              <LuPencil size={15} />
              Edit
            </button>

            <LoadingButton
              type="button"
              loading={loading.deleteId === group._id}
              loadingText="Deleting..."
              disabled={loading.deleteId === group._id}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleDeleteGroup(group);
              }}
              className="flex w-full cursor-pointer justify-center items-center gap-2 rounded-md px-3 py-2 border text-sm bg-rose-500 font-roboto hover:bg-rose-600 text-white sm:text-[14.5px]"
            >
              <LuTrash2 size={15} />
              Delete
            </LoadingButton>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <Link to={`/groups/${_id}`}>
        {/* Desktop and tablet card */}
        <li
          className={`relative hidden sm:block cursor-pointer w-full bg-white dark:bg-slate-900 rounded-xl shadow border border-cyan-100 dark:border-slate-700 transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 hover:border-cyan-300 dark:hover:border-cyan-800 hover:bg-cyan-100/20 dark:hover:bg-slate-800 ${
            showMenu ? "z-30" : "z-0"
          }`}
        >
          <img
            className="rounded-t-xl object-cover aspect-[4/2] w-full"
            src={imageUrl || null}
            alt={name}
          />

          <div className="flex justify-between items-center w-full px-2.5 py-2">
            <div className="w-full">
              <div className="flex justify-between items-center">
                <h1 className="text-slate-800/98 dark:text-slate-100 font-roboto font-medium text-[15px] truncate sm:w-50">
                  {name}
                </h1>
                {menuButtons(desktopMenuRef, groupData)}
              </div>

              <div className="flex justify-between items-center w-full">
                <div className="flex justify-around items-center">
                  <span className="flex items-center bg-cyan-50 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300 text-xs rounded-full font-roboto font-semibold px-2 py-1 max-w-22 truncate">
                    {category}
                  </span>
                </div>
                <p className="text-[12px] md:text-[12px] font-roboto font-medium text-slate-400 dark:text-slate-500">
                  {formattedDate(createdAt)}
                </p>
              </div>
            </div>
          </div>
        </li>

        {/* Mobile card */}
        <li
          className={`sm:hidden relative w-full bg-white/80 dark:bg-slate-900/90 custom-rounded shadow border border-cyan-100 dark:border-slate-700 transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 hover:border-cyan-200 dark:hover:border-cyan-800 hover:bg-cyan-100/20 dark:hover:bg-slate-800 ${
            showMenu ? "z-30" : "z-0"
          }`}
        >
          <div className="flex pr-1">
            <img
              className="rounded-l-full object-cover self-start w-17 h-15"
              src={imageUrl || null}
              alt={name}
            />

            <div className="w-full py-0.5 px-2 flex flex-col justify-center gap-1">
              <div className="flex justify-between items-center">
                <h1 className="text-slate-800/95 dark:text-slate-100 font-roboto font-medium text-[15px] truncate w-32">
                  {name}
                </h1>
                {menuButtons(mobileMenuRef, groupData)}
              </div>

              <div className="flex justify-between items-end">
                <p className="text-slate-700 dark:text-slate-300 font-syne font-medium text-[14.5px] truncate w-28">
                  {category}
                </p>
                <p className="text-xs font-roboto font-medium text-slate-500/80 dark:text-slate-400">
                  {formattedDate(createdAt)}
                </p>
              </div>
            </div>
          </div>
        </li>
      </Link>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Edit Group"
        description="Update your group details and members."
      >
        <form
          onSubmit={handleSubmit(handleGroupEdit)}
          className="space-y-2 px-2.5"
        >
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
                {groupMembers.map((member) => (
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

              {groupMembers.length === 6 ? (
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
                <div className="flex gap-2 mb-1">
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
                    className="flex-1 border-b border-slate-400 dark:border-slate-600 p-2 pb-1 font-roboto text-sm text-slate-800 dark:text-slate-100 bg-transparent outline-none transition focus:border-cyan-600 dark:placeholder:text-slate-500"
                  />

                  <button
                    type="button"
                    onClick={addMember}
                    disabled={!memberName.trim() || groupMembers.length >= 6}
                    className="flex items-center gap-1 cursor-pointer rounded-lg bg-cyan-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <FiPlus size={16} />
                    Add
                  </button>
                </div>
              )}

              {groupMembers.length !== 6 && (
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
              loading={loading.edit}
              loadingText="Updating..."
              disabled={loading.edit}
              className="cursor-pointer rounded-lg bg-cyan-600 px-3 py-1.5 font-roboto text-sm text-white transition hover:bg-cyan-700 md:py-2"
            >
              Update Group
            </LoadingButton>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default Group;
