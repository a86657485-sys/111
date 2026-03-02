import React from 'react';
import { useSupermarket } from '../context/SupermarketContext';
import { Package, AlertTriangle, TrendingUp, RefreshCw, Zap, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function ManagerDashboard() {
  const { products, updateProduct, restockProduct, codingMode } = useSupermarket();

  const totalSales = products.reduce((acc, p) => acc + (p.salesVolume * p.sellingPrice), 0);
  const lowStockItems = products.filter(p => p.shelfQuantity < 10);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <header className="mb-8 flex justify-between items-start">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-xl">
              <Package className="w-8 h-8 text-blue-600" />
            </div>
            超市负责人
          </h2>
          <p className="text-slate-500 mt-2">
            管理库存，检查货架存量，确保商品数据准确。
            <br/>
            <span className="text-sm text-blue-600 font-medium bg-blue-50 px-2 py-1 rounded mt-1 inline-block">
              学习重点：编码（条形码）将实体商品与数字记录连接起来。
            </span>
          </p>
        </div>

        <div className={`px-4 py-2 rounded-xl flex items-center gap-2 border ${
          codingMode ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-orange-50 border-orange-200 text-orange-700'
        }`}>
          {codingMode ? <Zap className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
          <div>
            <div className="text-xs font-bold uppercase opacity-70">运营效率</div>
            <div className="font-bold">{codingMode ? '高 (自动化)' : '低 (人工)'}</div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-green-100 rounded-lg">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="font-semibold text-slate-700">总销售额</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900">¥{totalSales.toFixed(2)}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-orange-100 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
            </div>
            <h3 className="font-semibold text-slate-700">货架缺货预警</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900">{lowStockItems.length} 项</p>
          <p className="text-sm text-slate-500">货架存量少于 10 件的商品</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Package className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="font-semibold text-slate-700">商品总数</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900">{products.length} 种</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-xl font-bold text-slate-800">库存管理</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-sm uppercase tracking-wider">
              <tr>
                <th className="p-4 font-medium">条形码 (ID)</th>
                <th className="p-4 font-medium">商品名称</th>
                <th className="p-4 font-medium">品牌</th>
                <th className="p-4 font-medium">价格</th>
                <th className="p-4 font-medium">货架数量</th>
                <th className="p-4 font-medium">仓库库存</th>
                <th className="p-4 font-medium">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-mono text-slate-600">{product.id}</td>
                  <td className="p-4 font-medium text-slate-900">{product.name}</td>
                  <td className="p-4 text-slate-600">{product.brand}</td>
                  <td className="p-4 text-slate-600">¥{product.sellingPrice.toFixed(2)}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      product.shelfQuantity < 10 ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                    }`}>
                      {product.shelfQuantity}
                    </span>
                  </td>
                  <td className="p-4 text-slate-600">{product.stockQuantity}</td>
                  <td className="p-4">
                    <button
                      onClick={() => restockProduct(product.id, 10)}
                      className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
                      title="从仓库移动 10 件商品到货架"
                    >
                      <RefreshCw className="w-4 h-4" />
                      补货上架
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
