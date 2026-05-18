import { useEffect, useState } from 'react';
import { useLeadStore } from '../../store/leadStore';
import { Search, Filter, SortDesc } from 'lucide-react';

export default function LeadFilter() {
  const { filters, setFilters } = useLeadStore();
  const [searchTerm, setSearchTerm] = useState(filters.search || '');

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters({ search: searchTerm });
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm, setFilters]);

  return (
    <div className="flex flex-col md:flex-row gap-4 items-center">
      
      {/* Search Input */}
      <div className="flex-1 w-full relative group">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
        </div>
        <input
          type="text"
          placeholder="Search leads by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all sm:text-sm shadow-sm hover:border-slate-300"
        />
      </div>

      <div className="flex flex-wrap sm:flex-nowrap gap-3 w-full md:w-auto items-center">
        {/* Status Filter */}
        <div className="relative w-full sm:w-auto group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Filter className="h-4 w-4 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
          </div>
          <select
            value={filters.status || ''}
            onChange={(e) => setFilters({ status: e.target.value })}
            className="block w-full pl-9 pr-8 py-2.5 text-sm border-slate-200 border bg-white rounded-lg shadow-sm hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all appearance-none text-slate-700 font-medium cursor-pointer"
          >
            <option value="">All Statuses</option>
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Qualified">Qualified</option>
            <option value="Lost">Lost</option>
          </select>
        </div>

        {/* Source Filter */}
        <div className="relative w-full sm:w-auto group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Filter className="h-4 w-4 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
          </div>
          <select
            value={filters.source || ''}
            onChange={(e) => setFilters({ source: e.target.value })}
            className="block w-full pl-9 pr-8 py-2.5 text-sm border-slate-200 border bg-white rounded-lg shadow-sm hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all appearance-none text-slate-700 font-medium cursor-pointer"
          >
            <option value="">All Sources</option>
            <option value="Website">Website</option>
            <option value="Instagram">Instagram</option>
            <option value="Referral">Referral</option>
          </select>
        </div>

        {/* Sort Filter */}
        <div className="relative w-full sm:w-auto group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SortDesc className="h-4 w-4 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
          </div>
          <select
            value={filters.sort || 'latest'}
            onChange={(e) => setFilters({ sort: e.target.value })}
            className="block w-full pl-9 pr-8 py-2.5 text-sm border-slate-200 border bg-white rounded-lg shadow-sm hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all appearance-none text-slate-700 font-medium cursor-pointer"
          >
            <option value="latest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>
    </div>
  );
}
