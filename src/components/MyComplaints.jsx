import { Inbox } from "lucide-react";

export default function MyComplaints({ complaints, onViewDetails, theme }) {
  const isDark = theme === "dark";

  const getStatusDot = (status) => {
    const map = {
      Pending: "bg-amber-500",
      "In Progress": "bg-blue-500",
      Resolved: "bg-emerald-500",
    };
    return map[status] || "bg-slate-400";
  };

  const surface = isDark
    ? "bg-[#1b1e24] border-[#282d37]"
    : "bg-[#fcfbf8] border-[#e5e1d8]";

  if (complaints.length === 0) {
    return (
      <div className={`rounded-xl border p-12 text-center ${surface}`}>
        <Inbox className={`w-9 h-9 mx-auto mb-2.5 ${isDark ? "text-[#4c5361]" : "text-[#b8b4aa]"}`} />
        <h2 className="text-sm font-semibold">No complaints yet</h2>
        <p className={`text-xs mt-1 ${isDark ? "text-[#8e95a2]" : "text-[#656970]"}`}>
          Submitted complaints will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className={`rounded-xl border overflow-hidden ${surface}`}>
      <div className={`px-5 py-3.5 border-b ${isDark ? "border-[#282d37]" : "border-[#e5e1d8]"}`}>
        <h1 className="text-base font-semibold tracking-tight">My Complaints</h1>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr
              className={`text-xs font-medium border-b ${
                isDark
                  ? "bg-[#17191f] text-[#8e95a2] border-[#282d37]"
                  : "bg-[#f3f1eb] text-[#656970] border-[#e5e1d8]"
              }`}
            >
              <th className="py-3 px-5 font-medium">ID</th>
              <th className="py-3 px-5 font-medium">Title</th>
              <th className="py-3 px-5 font-medium">Category</th>
              <th className="py-3 px-5 font-medium">Date</th>
              <th className="py-3 px-5 font-medium">Status</th>
              <th className="py-3 px-5 font-medium text-right">Details</th>
            </tr>
          </thead>
          <tbody className={`divide-y text-sm ${isDark ? "divide-[#252932]" : "divide-[#ece9e1]"}`}>
            {complaints.map((item) => (
              <tr
                key={item.id}
                className={`transition-colors ${isDark ? "hover:bg-[#20242c]" : "hover:bg-[#f6f4ee]"}`}
              >
                <td className={`py-3.5 px-5 font-mono text-xs whitespace-nowrap ${isDark ? "text-[#9aa1ae]" : "text-[#5c6068]"}`}>
                  {item.id}
                </td>
                <td className="py-3.5 px-5 font-medium">{item.title}</td>
                <td className={`py-3.5 px-5 text-xs ${isDark ? "text-[#b6bcc8]" : "text-[#4b4f56]"}`}>{item.category}</td>
                <td className={`py-3.5 px-5 text-xs whitespace-nowrap ${isDark ? "text-[#8e95a2]" : "text-[#656970]"}`}>{item.date}</td>
                <td className="py-3.5 px-5 whitespace-nowrap">
                  <span className="inline-flex items-center gap-2 text-xs font-medium">
                    <span className={`w-2 h-2 rounded-full ${getStatusDot(item.status)}`} />
                    <span>{item.status}</span>
                  </span>
                </td>
                <td className="py-3.5 px-5 text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => onViewDetails(item)}
                    className={`text-xs font-medium px-2.5 py-1 rounded-md border transition cursor-pointer ${
                      isDark
                        ? "bg-[#14161a] border-[#2c313c] text-[#c7cdd8] hover:text-white"
                        : "bg-[#f6f4ef] border-[#dcd8ce] text-[#3f434a] hover:text-[#111315]"
                    }`}
                  >
                    View details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}