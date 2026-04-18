import React from "react";
import { CheckCircle, Clock, AlertCircle } from "lucide-react";

interface StatusBadgeProps {
  status: "completed" | "running" | "failed" | string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  let badgeClasses = "bg-gray-100 text-gray-700";
  let Icon = Clock;
  let pulse = false;

  switch (status.toLowerCase()) {
    case "completed":
    case "success":
      badgeClasses = "bg-green-100 text-green-700";
      Icon = CheckCircle;
      break;
    case "running":
    case "in_progress":
      badgeClasses = "bg-[#ed1e28]/10 text-[#ed1e28]";
      Icon = Clock;
      pulse = true;
      break;
    case "failed":
    case "error":
      badgeClasses = "bg-red-100 text-red-700";
      Icon = AlertCircle;
      break;
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium gap-1.5 capitalize ${badgeClasses}`}
    >
      <Icon size={14} className={pulse ? "animate-spin" : ""} />
      {status}
    </span>
  );
};
