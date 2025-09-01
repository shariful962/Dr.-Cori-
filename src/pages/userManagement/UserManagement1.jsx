import React, { useState } from "react";

const users = [
  { name: "John Doe", email: "john.doe@examplecom", subscriber: true, subscription: "Voice Booster" },
  { name: "Jane Smith", email: "jane.smith@example.com", subscriber: true, subscription: "Voice Booster" },
  { name: "Robert Brown", email: "robert.brown@example.com", subscriber: true, subscription: "Visionary Sponsor" },
  { name: "Emily Davis", email: "emily.davis@example.com", subscriber: true, subscription: "Accessibility Advocate" },
  { name: "Michael Johnson", email: "michael.johnson@example.com", subscriber: true, subscription: "Accessibility Advocate" },
  { name: "Sarah Williams", email: "sarah.williams@example.com", subscriber: true, subscription: "Voice Booster" },
  { name: "David Martinez", email: "david.martinez@example.com", subscriber: true, subscription: "Health Hero" },
  { name: "Linda Wilson", email: "linda.wilson@example.com", subscriber: false, subscription: "Free" },
  { name: "James Taylor", email: "james.taylor@example.com", subscriber: false, subscription: "Free" },
  { name: "Mary Anderson", email: "mary.anderson@example.com", subscriber: false, subscription: "Free" },
];

const rowsPerPage = 4;

const UserManagement1 = () => {
  const [page, setPage] = useState(1);

  const startIndex = (page - 1) * rowsPerPage;
  const currentUsers = users.slice(startIndex, startIndex + rowsPerPage);

  const totalPages = Math.ceil(users.length / rowsPerPage);

  return (
    <div className="bg-gray-100 min-h-screen flex justify-center items-start py-10">
      <div className="bg-white p-6 rounded-lg shadow-md w-11/12 max-w-5xl">
        <h2 className="text-2xl font-bold mb-4">User management</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-3 font-semibold">User Name</th>
                <th className="p-3 font-semibold">Email</th>
                <th className="p-3 font-semibold">Subscriber</th>
                <th className="p-3 font-semibold">Subscription type</th>
              </tr>
            </thead>
            <tbody>
              {currentUsers.map((user, index) => (
                <tr key={index} className="border hover:bg-gray-50">
                  <td className="p-3">{user.name}</td>
                  <td className="p-3">{user.email}</td>
                  <td className="p-3">
                    {user.subscriber ? (
                      <span className="text-blue-600 font-semibold">Yes</span>
                    ) : (
                      <span className="text-red-500 font-semibold">No</span>
                    )}
                  </td>
                  <td className="p-3">{user.subscription}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
          <span>
            {startIndex + 1}-{Math.min(startIndex + rowsPerPage, users.length)} of {users.length}
          </span>
          <div className="flex space-x-2">
            <button
              onClick={() => setPage(page > 1 ? page - 1 : 1)}
              className="px-2 py-1 border rounded disabled:opacity-50"
              disabled={page === 1}
            >
              ◀
            </button>
            <button
              onClick={() => setPage(page < totalPages ? page + 1 : totalPages)}
              className="px-2 py-1 border rounded disabled:opacity-50"
              disabled={page === totalPages}
            >
              ▶
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagement1;
