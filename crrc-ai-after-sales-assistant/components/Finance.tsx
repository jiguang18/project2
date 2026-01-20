import React from 'react';
import { CreditCard, DollarSign, PieChart as PieIcon, ArrowUpRight, Shield, Building } from 'lucide-react';

const Finance: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
       <div className="flex justify-between items-center mb-2">
        <div>
           <h2 className="text-2xl font-bold text-slate-800">Financial Services</h2>
           <p className="text-slate-500">Integrated Banking & Supply Chain Financing</p>
        </div>
        <button className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-medium text-sm hover:bg-indigo-700 shadow-md">
           New Application
        </button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-xl p-6 text-white shadow-lg">
          <div className="flex justify-between items-start mb-4">
             <div className="p-2 bg-white/20 rounded-lg"><DollarSign size={24} /></div>
             <span className="text-xs bg-indigo-400/30 px-2 py-1 rounded text-white/90">Available</span>
          </div>
          <p className="text-indigo-100 text-sm font-medium">Pre-approved Credit</p>
          <h3 className="text-3xl font-bold mt-1">¥ 5,000,000</h3>
          <div className="mt-4 pt-4 border-t border-indigo-400/30 flex justify-between text-xs text-indigo-100">
            <span>Interest Rate: 3.85%</span>
            <span>Bank of Communications</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm flex flex-col justify-between">
           <div>
             <div className="text-slate-500 text-sm font-medium">Outstanding Loans</div>
             <h3 className="text-2xl font-bold text-slate-800 mt-1">¥ 1,240,000</h3>
           </div>
           <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden">
             <div className="bg-indigo-500 h-full rounded-full" style={{ width: '25%' }}></div>
           </div>
           <p className="text-xs text-slate-400 mt-2">25% of limit utilized</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm flex flex-col justify-between">
           <div>
             <div className="text-slate-500 text-sm font-medium">Pending Approvals</div>
             <h3 className="text-2xl font-bold text-slate-800 mt-1">2 Requests</h3>
           </div>
           <div className="flex gap-2 mt-4">
             <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">Spare Parts #991</span>
             <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">Maintenance Kit</span>
           </div>
        </div>
      </div>

      {/* Products Section */}
      <h3 className="text-lg font-bold text-slate-800 mt-8">Recommended Products</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Product 1 */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 hover:border-indigo-300 transition shadow-sm group">
          <div className="flex justify-between items-start">
             <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition">
                  <Building size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Supply Chain Rapid Loan</h4>
                  <p className="text-xs text-slate-500">For CRRC Certified Partners</p>
                </div>
             </div>
             <ArrowUpRight className="text-slate-400 group-hover:text-indigo-600" />
          </div>
          <p className="text-sm text-slate-600 mt-4 leading-relaxed">
            Instant financing for spare parts procurement based on historical maintenance data. No collateral required for amounts under ¥500k.
          </p>
          <div className="mt-4 pt-4 border-t border-slate-100 flex gap-4 text-sm font-medium">
             <div className="text-slate-700"><span className="text-slate-400 font-normal">Rate:</span> 3.5%</div>
             <div className="text-slate-700"><span className="text-slate-400 font-normal">Term:</span> 6 Months</div>
          </div>
          <button className="w-full mt-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 text-sm font-medium transition">
            Apply Now
          </button>
        </div>

        {/* Product 2 */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 hover:border-indigo-300 transition shadow-sm group">
          <div className="flex justify-between items-start">
             <div className="flex items-center gap-3">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg group-hover:bg-emerald-600 group-hover:text-white transition">
                  <Shield size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Equipment Insurance Plus</h4>
                  <p className="text-xs text-slate-500">Extended Warranty Coverage</p>
                </div>
             </div>
             <ArrowUpRight className="text-slate-400 group-hover:text-indigo-600" />
          </div>
          <p className="text-sm text-slate-600 mt-4 leading-relaxed">
            Covers 90% of repair costs for critical components. Integrates directly with the fault diagnosis system for instant claim processing.
          </p>
           <div className="mt-4 pt-4 border-t border-slate-100 flex gap-4 text-sm font-medium">
             <div className="text-slate-700"><span className="text-slate-400 font-normal">Premium:</span> 1.2% / yr</div>
             <div className="text-slate-700"><span className="text-slate-400 font-normal">Coverage:</span> Full</div>
          </div>
          <button className="w-full mt-4 py-2 border border-emerald-600 text-emerald-600 rounded-lg hover:bg-emerald-50 text-sm font-medium transition">
            View Details
          </button>
        </div>

      </div>
    </div>
  );
};

export default Finance;
