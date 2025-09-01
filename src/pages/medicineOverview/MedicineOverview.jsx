import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react"; // icons

const scanMed = [
  { id: 1, med: "Aspirin", totalScan: 10 },
  { id: 2, med: "Aspirin", totalScan: 10 },
  { id: 3, med: "Aspirin", totalScan: 10 },
  { id: 4, med: "Aspirin", totalScan: 10 },
  { id: 5, med: "Aspirin", totalScan: 10 },
  { id: 6, med: "Aspirin", totalScan: 10 },
  { id: 7, med: "Aspirin", totalScan: 10 },
  { id: 8, med: "Aspirin", totalScan: 10 },
  { id: 9, med: "Aspirin", totalScan: 10 },
  { id: 10, med: "Aspirin", totalScan: 10 },
  { id: 11, med: "Aspirin", totalScan: 10 },
  { id: 12, med: "Aspirin", totalScan: 10 },
  { id: 13, med: "Aspirin", totalScan: 10 },
  { id: 14, med: "Aspirin", totalScan: 10 },
  { id: 15, med: "Aspirin", totalScan: 10 },
  { id: 16, med: "Aspirin", totalScan: 10 },
  { id: 17, med: "Aspirin", totalScan: 10 },
  { id: 18, med: "Aspirin", totalScan: 10 },
  { id: 19, med: "Aspirin", totalScan: 10 },
];

const MedicineOverview = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const totalItems = scanMed.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);

  const currentData = scanMed.slice(startIndex, endIndex);

  const hasScans = scanMed.some((med) => med.totalScan > 0);

  return (
    <div className="min-h-[calc(100vh-90px)] font-Poppins bg-bgClr px-4 md:px-16 lg:px-20 pb-10">
      <h1 className="title pt-5 md:pt-13.5">Medicines overview</h1>

      <div className="mt-8 overflow-x-auto border border-[#848484] rounded-2xl">
        <table className="min-w-full rounded-2xl bg-white">
          <thead>
            <tr className="bg-[#F8F9FB] text-left border-b border-[#C8D9E5] text-xl">
              <th className="p-3 font-medium border-r border-[#C8D9E5]">
                Scanned Med
              </th>
              <th className="p-3 font-medium border-r border-[#C8D9E5]">
                Total scanned
              </th>
            </tr>
          </thead>
          <tbody>
            {hasScans ? (
              currentData.map((med) => (
                <tr key={med.id} className="border-b border-[#C8D9E5] text-stroke">
                  <td className="px-3 py-6 border-r border-[#C8D9E5]">
                    {med.med}
                  </td>
                  <td className="px-3 py-6 border-r border-[#C8D9E5]">
                    {med.totalScan}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={2}
                  className="px-3 py-6 text-center text-gray-500"
                >
                  No scanned medicine
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Compact Pagination → only show if more items than one page */}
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
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="p-1 rounded disabled:opacity-40"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
};

export default MedicineOverview;

// import React, { useState } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react"; // icons

// const scanMed = [
//   { id: 1, med: "Aspirin", totalScan: 10 },
//   { id: 2, med: "Aspirin", totalScan: 10 },
//   { id: 3, med: "Aspirin", totalScan: 10 },
//   { id: 4, med: "Aspirin", totalScan: 10 },
//   { id: 5, med: "Aspirin", totalScan: 10 },
//   { id: 6, med: "Aspirin", totalScan: 10 },
//   { id: 7, med: "Aspirin", totalScan: 10 },
//   { id: 8, med: "Aspirin", totalScan: 10 },
//   { id: 9, med: "Aspirin", totalScan: 10 },
//   { id: 10, med: "Aspirin", totalScan: 10 },
//   { id: 11, med: "Aspirin", totalScan: 10 },
//   { id: 12, med: "Aspirin", totalScan: 10 },
//   { id: 13, med: "Aspirin", totalScan: 10 },
//   { id: 14, med: "Aspirin", totalScan: 10 },
//   { id: 15, med: "Aspirin", totalScan: 10 },
//   { id: 16, med: "Aspirin", totalScan: 10 },
//   { id: 17, med: "Aspirin", totalScan: 10 },
//   { id: 18, med: "Aspirin", totalScan: 10 },
//   { id: 19, med: "Aspirin", totalScan: 10 },
// ];

// const MedicineOverview = () => {
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 5;

//   const totalItems = scanMed.length;
//   const totalPages = Math.ceil(totalItems / itemsPerPage);

//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = Math.min(startIndex + itemsPerPage, totalItems);

//   const currentData = scanMed.slice(startIndex, endIndex);

//   const hasScans = scanMed.some((med) => med.totalScan > 0);

//   return (
//     <div className="min-h-[calc(100vh-90px)] font-Poppins bg-bgClr px-4 md:px-16 lg:px-20 pb-10">
//       <h1 className="title pt-5 md:pt-13.5">Medicines overview</h1>

//     <div className="mt-8 overflow-x-auto border border-[#848484] rounded-2xl">
//   <table className="min-w-full rounded-2xl bg-white">
//     <thead>
//       <tr className="bg-[#F8F9FB] text-left border-b border-[#C8D9E5] text-xl">
//         <th className="p-3 font-medium border-r border-[#C8D9E5]">Scanned Med</th>
//         <th className="p-3 font-medium border-r border-[#C8D9E5]">Total scanned</th>
//       </tr>
//     </thead>
//     <tbody>
//       {hasScans ? (
//         currentData.map((med) => (
//           <tr key={med.id} className="border-b border-[#C8D9E5] text-stroke">
//             <td className="px-3 py-6 border-r border-[#C8D9E5]">{med.med}</td>
//             <td className="px-3 py-6 border-r border-[#C8D9E5]">{med.totalScan}</td>
//           </tr>
//         ))
//       ) : (
//         <tr>
//           <td colSpan={2} className="px-3 py-6 text-center text-gray-500">
//             No scanned medicine
//           </td>
//         </tr>
//       )}
//     </tbody>
//   </table>
// </div>


//       {/* Compact Pagination → only show if more items than one page */}
//       {totalItems > itemsPerPage && (
//         <div className="flex justify-end items-center mt-4 space-x-4 text-sm text-gray-600">
//           <span>
//             {startIndex + 1} – {endIndex} of {totalItems}
//           </span>
//           <button
//             onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
//             disabled={currentPage === 1}
//             className="p-1 rounded disabled:opacity-40"
//           >
//             <ChevronLeft size={18} />
//           </button>
//           <button
//             onClick={() =>
//               setCurrentPage((prev) => Math.min(prev + 1, totalPages))
//             }
//             disabled={currentPage === totalPages}
//             className="p-1 rounded disabled:opacity-40"
//           >
//             <ChevronRight size={18} />
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default MedicineOverview;



