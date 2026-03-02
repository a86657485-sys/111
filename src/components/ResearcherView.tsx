import React from 'react';
import { useSupermarket } from '../context/SupermarketContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Search, BarChart2, PieChart as PieChartIcon, Database } from 'lucide-react';

export default function ResearcherView() {
  const { products } = useSupermarket();

  const salesData = products.map(p => ({
    name: `${p.name} (${p.brand})`,
    sales: p.salesVolume,
    stock: p.stockQuantity + p.shelfQuantity
  }));

  const categoryData = products.reduce((acc, curr) => {
    const existing = acc.find(item => item.name === curr.category);
    if (existing) {
      existing.value += curr.salesVolume;
    } else {
      acc.push({ name: curr.category, value: curr.salesVolume });
    }
    return acc;
  }, [] as { name: string; value: number }[]);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
          <div className="p-3 bg-purple-100 rounded-xl">
            <Search className="w-8 h-8 text-purple-600" />
          </div>
          市场调研员
        </h2>
        <p className="text-slate-500 mt-2">
          分析销售趋势、库存水平和商品表现。
          <br/>
          <span className="text-sm text-purple-600 font-medium bg-purple-50 px-2 py-1 rounded mt-1 inline-block">
            学习重点：编码使我们能够将单笔交易汇总成有意义的统计数据。
          </span>
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-[500px]">
          <div className="flex items-center gap-2 mb-6">
            <BarChart2 className="w-5 h-5 text-slate-400" />
            <h3 className="font-bold text-slate-800">销售量 vs 库存量</h3>
          </div>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={salesData} margin={{ bottom: 100 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{fontSize: 10}} interval={0} angle={-45} textAnchor="end" />
              <YAxis />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Legend verticalAlign="top"/>
              <Bar dataKey="sales" name="销售量" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="stock" name="当前库存" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-[500px]">
          <div className="flex items-center gap-2 mb-6">
            <PieChartIcon className="w-5 h-5 text-slate-400" />
            <h3 className="font-bold text-slate-800">按类别销售占比</h3>
          </div>
          <ResponsiveContainer width="100%" height="85%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
                label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                 contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center gap-2">
          <Database className="w-5 h-5 text-slate-400" />
          <h3 className="text-xl font-bold text-slate-800">原始数据查询</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider">
              <tr>
                <th className="p-4">商品名称</th>
                <th className="p-4">品牌</th>
                <th className="p-4">类别</th>
                <th className="p-4">进价</th>
                <th className="p-4">售价</th>
                <th className="p-4">利润</th>
                <th className="p-4">产地</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-medium text-slate-900">{product.name}</td>
                  <td className="p-4 text-slate-600">{product.brand}</td>
                  <td className="p-4 text-slate-600">{product.category}</td>
                  <td className="p-4 text-slate-600">¥{product.purchasePrice.toFixed(2)}</td>
                  <td className="p-4 text-slate-600">¥{product.sellingPrice.toFixed(2)}</td>
                  <td className="p-4 text-green-600 font-medium">
                    ¥{(product.sellingPrice - product.purchasePrice).toFixed(2)}
                  </td>
                  <td className="p-4 text-slate-600">{product.origin}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
