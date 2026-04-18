import React from "react";

interface SkillGapItemProps {
  skill: any;
}

export const SkillGapItem: React.FC<SkillGapItemProps> = ({ skill }) => {
  const isHighDemand = skill.market_demand && skill.market_demand >= 70;
  const isMediumDemand = skill.market_demand && skill.market_demand >= 50 && skill.market_demand < 70;

  let demandColor = "bg-gray-200 text-gray-700";
  let barColor = "bg-gray-400";
  let label = "Low";

  if (isHighDemand) {
    demandColor = "bg-red-100 text-red-700";
    barColor = "bg-red-500";
    label = "Very High";
  } else if (isMediumDemand) {
    demandColor = "bg-orange-100 text-orange-700";
    barColor = "bg-orange-500";
    label = "High";
  } else if (skill.market_demand && skill.market_demand >= 30) {
    demandColor = "bg-yellow-100 text-yellow-700";
    barColor = "bg-yellow-500";
    label = "Medium";
  }

  const demandPercent = skill.market_demand ? Math.round(skill.market_demand) : 0;

  return (
    <div className="bg-[#f8f9fa] border border-[#959597]/10 rounded-[16px] p-5 hover:border-[#ed1e28]/30 hover:shadow-md hover:bg-white transition-all mb-4">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-3">
        <h3 className="font-bold text-gray-900 text-base">{skill.skill_name}</h3>
        <div className="flex gap-2">
          {skill.importance && (
            <span className="text-[10px] font-bold text-gray-500 bg-white border border-gray-200 px-2.5 py-1 rounded-[6px] tracking-wide uppercase">
              {skill.importance}
            </span>
          )}
          {skill.priority && (
            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-[6px] tracking-wide uppercase ${
              skill.priority === "high" ? "bg-red-100 text-red-700" :
              skill.priority === "medium" ? "bg-orange-100 text-orange-700" :
              "bg-gray-100 text-gray-700"
            }`}>
              {skill.priority} Priority
            </span>
          )}
        </div>
      </div>
      
      {skill.market_demand !== undefined && skill.market_demand !== null && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex justify-between items-center mb-1.5">
            <span className={`text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1 ${demandColor}`}>
              Market Demand: {label} ({demandPercent}%)
            </span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2 mb-2 overflow-hidden">
            <div 
              className={`h-2 rounded-full ${barColor} transition-all duration-1000 ease-out`} 
              style={{ width: `${demandPercent}%` }}
            ></div>
          </div>
          
          {isHighDemand && (
            <p className="text-xs text-orange-600 font-medium flex items-center gap-1 mt-1.5">
              🔥 This skill is highly sought after!
            </p>
          )}
        </div>
      )}
    </div>
  );
};
