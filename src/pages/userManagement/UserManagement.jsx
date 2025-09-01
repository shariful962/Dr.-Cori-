import React, { useState } from "react"; 
import { ChevronLeft, ChevronRight } from "lucide-react";

const users = [
  { name: "John Doe", email: "johndoe@gmail.com", subscriber: true, subscription: "voice booster" },
  { name: "Jane Smith", email: "jane.smith@example.com", subscriber: true, subscription: "voice booster" },
  { name: "Robert Brown", email: "robert.brown@example.com", subscriber: false, subscription: "Visionary Sponsor" },
  { name: "Emily Davis", email: "emily.davis@example.com", subscriber: true, subscription: "Accessibility Advocate" },
  { name: "Michael Johnson", email: "michael.johnson@example.com", subscriber: true, subscription: "Health Hero" },
  { name: "Linda Wilson", email: "linda.wilson@example.com", subscriber: false, subscription: "free" },
];

const UserManagement = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const totalItems = users.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const currentUsers = users.slice(startIndex, endIndex);

  const hasUsers = users.length > 0;

  return (
    <div className="min-h-[calc(100vh-90px)] font-Poppins bg-bgClr px-4 md:px-16 lg:px-20 pb-10">
      <h1 className="title pt-5 md:pt-13.5">User management</h1>

      <div className="mt-8 overflow-x-auto border border-[#848484] rounded-2xl">
        <table className="min-w-full rounded-2xl bg-white">
          <thead>
            <tr className="bg-[#F8F9FB] text-left border-b border-[#C8D9E5] text-xl">
              <th className="p-3 font-medium border-r border-[#C8D9E5]">User Name</th>
              <th className="p-3 font-medium border-r border-[#C8D9E5]">Email</th>
              <th className="p-3 font-medium border-r border-[#C8D9E5]">Subscriber</th>
              <th className="p-3 font-medium border-r border-[#C8D9E5]">Subscription type</th>
            </tr>
          </thead>
          <tbody>
            {hasUsers ? (
              currentUsers.map((user, index) => (
                <tr key={index} className="border-b border-[#C8D9E5] text-stroke">
                  <td className="px-3 py-6 border-r border-[#C8D9E5]">{user.name}</td>
                  <td className="px-3 py-6 border-r border-[#C8D9E5]">{user.email}</td>
                  <td className="px-3 py-6 border-r border-[#C8D9E5]">
                    {user.subscriber ? (
                      <span className="text-Primary">Yes</span>
                    ) : (
                      <span className="text-red-500">No</span>
                    )}
                  </td>
                  <td className="px-3 py-6 border-r border-[#C8D9E5]">{user.subscription}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="px-3 py-6 text-center text-gray-500">
                  No Users
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalItems > itemsPerPage && (
        <div className="flex justify-end items-center mt-4 space-x-4 text-sm text-gray-600">
          <span>
            {startIndex + 1} – {endIndex} of {totalItems}
          </span>
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="p-1 rounded disabled:opacity-40"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="p-1 rounded disabled:opacity-40"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </div>
  );
};

export default UserManagement;


