import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Package, Search, ArrowRight, BookOpen, X } from 'lucide-react';
import { Role } from '../types';

interface RoleSelectionProps {
  onSelectRole: (role: Role) => void;
}

export default function RoleSelection({ onSelectRole }: RoleSelectionProps) {
  const [showLessonInfo, setShowLessonInfo] = useState(false);

  const roles = [
    {
      id: 'manager',
      title: '超市负责人',
      icon: Package,
      color: 'bg-blue-500',
      description: '管理库存，检查缺货情况，分析经营业绩。',
      delay: 0.1
    },
    {
      id: 'customer',
      title: '顾客',
      icon: ShoppingCart,
      color: 'bg-emerald-500',
      description: '选购商品，扫描条形码查看信息，体验结账流程。',
      delay: 0.2
    },
    {
      id: 'researcher',
      title: '市场调研员',
      icon: Search,
      color: 'bg-purple-500',
      description: '分析市场趋势，查看销售数据和商品受欢迎程度。',
      delay: 0.3
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 relative">
      <button
        onClick={() => setShowLessonInfo(true)}
        className="absolute top-6 right-6 flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-200 transition-colors font-medium"
      >
        <BookOpen className="w-4 h-4" />
        课程说明
      </button>

      <div className="max-w-4xl w-full text-center mb-12">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-slate-900 mb-4"
        >
          超市数据管理角色扮演
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-slate-600 max-w-2xl mx-auto"
        >
          在真实场景中体验数据管理与编码（条形码）的关系。请选择一个角色开始！
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full">
        {roles.map((role) => (
          <motion.button
            key={role.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: role.delay }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectRole(role.id as Role)}
            className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all border border-slate-100 text-left group relative overflow-hidden"
          >
            <div className={`absolute top-0 right-0 w-32 h-32 ${role.color} opacity-5 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110`} />
            
            <div className={`w-14 h-14 ${role.color} rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg shadow-blue-500/20`}>
              <role.icon className="w-7 h-7" />
            </div>
            
            <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
              {role.title}
            </h3>
            <p className="text-slate-500 leading-relaxed mb-8">
              {role.description}
            </p>
            
            <div className="flex items-center text-sm font-bold text-slate-400 group-hover:text-blue-600 transition-colors">
              开始扮演 <ArrowRight className="w-4 h-4 ml-2" />
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {showLessonInfo && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-xl max-w-2xl w-full overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                  第16课：数据管理与编码
                </h3>
                <button 
                  onClick={() => setShowLessonInfo(false)}
                  className="p-2 hover:bg-slate-200 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div>
                  <h4 className="font-bold text-slate-900 mb-2">学习目标</h4>
                  <ul className="list-disc list-inside text-slate-600 space-y-1">
                    <li>了解数据管理的方式。</li>
                    <li>通过实例，了解数据管理与编码（条形码）的关系。</li>
                    <li>体验不同角色（负责人、顾客、调研员）对同一数据的不同需求。</li>
                  </ul>
                </div>

                <div className="bg-blue-50 p-4 rounded-xl">
                  <h4 className="font-bold text-blue-900 mb-2 text-sm uppercase tracking-wide">核心概念：编码</h4>
                  <p className="text-blue-800 mb-2">
                    <strong>数据编码</strong>是保持信息社会组织与秩序的科学基础。
                    只有通过编码（如商品上的<strong>条形码/GTIN</strong>）建立起数据间的内在联系，才能实现精准的数字化管理。
                  </p>
                  <p className="text-blue-800 text-sm border-t border-blue-200 pt-2 mt-2">
                    <strong>新功能体验：</strong> 在应用右上角切换“有编码模式”和“无编码模式”，对比体验自动化扫描的高效与人工查询的低效。
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 mb-2">活动指南</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-3 border border-slate-200 rounded-lg">
                      <div className="font-bold text-emerald-600 mb-1">顾客</div>
                      <p className="text-xs text-slate-500">扫描商品，体验条形码如何瞬间调取价格、产地等数据。</p>
                    </div>
                    <div className="p-3 border border-slate-200 rounded-lg">
                      <div className="font-bold text-blue-600 mb-1">超市负责人</div>
                      <p className="text-xs text-slate-500">监控库存变化，当顾客结账时，库存数据会自动更新。</p>
                    </div>
                    <div className="p-3 border border-slate-200 rounded-lg">
                      <div className="font-bold text-purple-600 mb-1">市场调研员</div>
                      <p className="text-xs text-slate-500">分析汇总后的数据，发现销售趋势和库存问题。</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-6 border-t border-slate-100 bg-slate-50 text-right">
                <button 
                  onClick={() => setShowLessonInfo(false)}
                  className="px-6 py-2 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors"
                >
                  明白了
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
