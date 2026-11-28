import { X } from "lucide-react";

export default function ComplaintModal({ complaint, onClose, theme }) {
  if (!complaint) return null;

  const isDark = theme === "dark";

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        className={`rounded-xl max-w-md w-full p-6 border shadow-xl ${
          isDark
            ? "bg-[#1b1e24] border-[#282d37] text-[#e6e8ec]"
            : "bg-[#fcfbf8] border-[#e5e1d8] text-[#1c1e21]"
        }`}
      >
        <div className={`flex items-start justify-between gap-4 border-b pb-4 ${isDark ? "border-[#282d37]" : "border-[#e5e1d8]"}`}>
          <div>
            <span className={`text-xs font-mono ${isDark ? "text-[#8e95a2]" : "text-[#656970]"}`}>
              {complaint.id}
            </span>
            <h2 className="text-base font-semibold mt-0.5">{complaint.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className={`p-1 rounded-md transition cursor-pointer ${
              isDark ? "text-[#8e95a2] hover:bg-[#252932]" : "text-[#656970] hover:bg-[#efece4]"
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="py-4 space-y-4">
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className={`block ${isDark ? "text-[#7a8290]" : "text-[#80848c]"}`}>Category</span>
              <span className="font-medium mt-0.5 block">{complaint.category}</span>
            </div>
            <div>
              <span className={`block ${isDark ? "text-[#7a8290]" : "text-[#80848c]"}`}>Priority</span>
              <span className="font-medium mt-0.5 block">{complaint.priority}</span>
            </div>
            <div>
              <span className={`block ${isDark ? "text-[#7a8290]" : "text-[#80848c]"}`}>Submitted Date</span>
              <span className="font-medium mt-0.5 block">{complaint.date}</span>
            </div>
            <div>
              <span className={`block ${isDark ? "text-[#7a8290]" : "text-[#80848c]"}`}>Submitted By</span>
              <span className="font-medium mt-0.5 block">{complaint.studentName}</span>
            </div>
          </div>

          <div className={`p-3.5 rounded-lg border ${isDark ? "bg-[#14161a] border-[#282d37]" : "bg-[#f6f4ef] border-[#e5e1d8]"}`}>
            <p className={`text-xs font-medium mb-1 ${isDark ? "text-[#8e95a2]" : "text-[#656970]"}`}>
              Description
            </p>
            <p className={`text-sm leading-relaxed ${isDark ? "text-[#c7cdd8]" : "text-[#3f434a]"}`}>
              {complaint.description}
            </p>
          </div>
        </div>

        <div className={`flex items-center justify-between pt-4 border-t ${isDark ? "border-[#282d37]" : "border-[#e5e1d8]"}`}>
          <span className={`text-xs ${isDark ? "text-[#8e95a2]" : "text-[#656970]"}`}>
            Status: <strong className={isDark ? "text-[#e6e8ec]" : "text-[#1c1e21]"}>{complaint.status}</strong>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-medium rounded-md transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}