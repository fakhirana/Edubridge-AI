import React from "react";
import { TrendingUp, MapPin, Building, Briefcase, Activity } from "lucide-react";

interface MarketInsightsCardProps {
  insights: any;
}

export const MarketInsightsCard: React.FC<MarketInsightsCardProps> = ({ insights }) => {
  if (!insights?.available) {
    return (
      <div className="bg-white rounded-[24px] p-7 shadow-sm border border-[#959597]/20 flex flex-col items-center justify-center text-center">
        <TrendingUp size={36} className="text-gray-300 mb-4" />
        <p className="text-lg font-bold text-gray-900 mb-2">Market Insights Belum Tersedia</p>
        <p className="text-gray-500 font-medium text-sm">
          Jalankan scraping untuk mendapatkan data real-time terkait job role ini.
        </p>
      </div>
    );
  }

  const formatSalary = (amount: number) => {
    if (amount >= 1000000) {
      return `Rp ${(amount / 1000000).toFixed(1)}jt`;
    }
    return `Rp ${amount.toLocaleString("id-ID")}`;
  };

  return (
    <div className="bg-white rounded-[24px] p-7 shadow-sm border border-[#959597]/20 border-t-[6px] border-t-[#ed1e28] text-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-[#ed1e28]/10 rounded-[12px] flex items-center justify-center">
          <TrendingUp size={20} className="text-[#ed1e28]" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Market Insights</h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Based on {insights.total_postings || 0} real job postings
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Salary */}
        {insights.salary_insights?.available && (
          <div>
            <h3 className="flex items-center gap-2 font-bold text-gray-800 mb-3">
              <span className="text-xl">💰</span> Salary Range
            </h3>
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
              <div className="text-lg font-bold text-[#ed1e28]">
                {formatSalary(insights.salary_insights.min)} - {formatSalary(insights.salary_insights.max)}
              </div>
              <div className="text-xs text-gray-500 mt-1 uppercase tracking-wider font-semibold">
                Average: {formatSalary(insights.salary_insights.average)}
              </div>
            </div>
          </div>
        )}

        {/* Top Skills */}
        {insights.top_skills && insights.top_skills.length > 0 && (
          <div>
            <h3 className="flex items-center gap-2 font-bold text-gray-800 mb-3">
              <span className="text-xl">🔥</span> Top Skills in Demand
            </h3>
            <div className="flex flex-wrap gap-2">
              {insights.top_skills.slice(0, 10).map((skill: any, idx: number) => (
                <div key={idx} className="flex items-center gap-1.5 bg-orange-50 text-orange-700 px-3 py-1.5 rounded-lg border border-orange-100">
                  <span className="font-semibold">{skill.skill}</span>
                  <span className="text-xs font-bold opacity-75">{skill.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Companies & Locations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {insights.top_companies && insights.top_companies.length > 0 && (
            <div>
              <h3 className="flex items-center gap-2 font-bold text-gray-800 mb-3">
                <Building size={16} className="text-gray-400" /> Top Companies
              </h3>
              <ul className="space-y-2">
                {insights.top_companies.slice(0, 5).map((comp: any, idx: number) => (
                  <li key={idx} className="flex justify-between items-center text-sm">
                    <span className="font-medium text-gray-700">{comp.company}</span>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">{comp.postings} jobs</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {insights.location_distribution && insights.location_distribution.length > 0 && (
            <div>
              <h3 className="flex items-center gap-2 font-bold text-gray-800 mb-3">
                <MapPin size={16} className="text-gray-400" /> Job Locations
              </h3>
              <ul className="space-y-2">
                {insights.location_distribution.slice(0, 5).map((loc: any, idx: number) => (
                  <li key={idx} className="flex justify-between items-center text-sm">
                    <span className="font-medium text-gray-700">{loc.location}</span>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                      {Math.round((loc.count / insights.total_postings) * 100)}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
