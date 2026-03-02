import React, { useState } from 'react';
import { useSupermarket } from '../context/SupermarketContext';
import { ShoppingCart, Scan, Info, Check, Trash2, Search, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';

export default function CustomerView() {
  const { products, cart, addToCart, removeFromCart, checkout, codingMode } = useSupermarket();
  const [scannedProduct, setScannedProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [isCheckingPrice, setIsCheckingPrice] = useState<string | null>(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const handleScan = (product: Product) => {
    if (codingMode) {
      // Instant scan in coding mode
      setScannedProduct(product);
    } else {
      // Simulated delay in no-coding mode
      setIsCheckingPrice(product.id);
      setTimeout(() => {
        setIsCheckingPrice(null);
        setScannedProduct(product);
      }, 1500);
    }
  };

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    setScannedProduct(null); 
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.sellingPrice * item.quantity), 0);

  const handleCheckout = () => {
    if (codingMode) {
      // Instant checkout
      checkout();
      setIsCheckoutOpen(false);
      setShowReceipt(true);
    } else {
      // Slow checkout
      setIsProcessingPayment(true);
      setTimeout(() => {
        checkout();
        setIsProcessingPayment(false);
        setIsCheckoutOpen(false);
        setShowReceipt(true);
      }, 3000);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto h-[calc(100vh-80px)] flex flex-col">
      <header className="mb-6 flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
            <div className={`p-3 rounded-xl ${codingMode ? 'bg-emerald-100' : 'bg-orange-100'}`}>
              <ShoppingCart className={`w-8 h-8 ${codingMode ? 'text-emerald-600' : 'text-orange-600'}`} />
            </div>
            顾客购物
          </h2>
          <p className="text-slate-500 mt-2">
            {codingMode 
              ? "高效模式：扫描条形码快速获取价格并结账。" 
              : "低效模式：需人工查询价格，结账速度较慢。"}
          </p>
        </div>
        
        <button 
          onClick={() => setIsCheckoutOpen(true)}
          className="relative p-3 bg-white border border-slate-200 rounded-xl shadow-sm hover:bg-slate-50 transition-colors"
        >
          <ShoppingCart className="w-6 h-6 text-slate-700" />
          {cart.length > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
              {cart.reduce((acc, item) => acc + item.quantity, 0)}
            </span>
          )}
        </button>
      </header>

      {/* Shelf Grid */}
      <div className="flex-1 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 overflow-y-auto pb-20 p-2">
        {products.map((product) => (
          <motion.div 
            key={product.id}
            layoutId={product.id}
            className={`bg-white p-4 rounded-2xl shadow-sm border-2 flex flex-col justify-between relative overflow-hidden group ${
              product.shelfQuantity === 0 ? 'border-slate-100 opacity-60' : 'border-slate-100 hover:border-blue-200'
            }`}
          >
            {/* Shelf Label Visual */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-100" />
            
            <div className="mt-2">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{product.category}</span>
                {codingMode ? (
                   <div className="bg-slate-100 text-slate-500 text-[10px] font-mono px-1.5 py-0.5 rounded">
                    {product.id.slice(-4)}
                  </div>
                ) : (
                  <div className="bg-orange-50 text-orange-400 text-[10px] font-bold px-1.5 py-0.5 rounded">
                    无编码
                  </div>
                )}
              </div>
              
              <h3 className="text-lg font-bold text-slate-900 leading-tight mb-1">{product.name}</h3>
              <p className="text-sm text-slate-500 mb-3">{product.brand}</p>
              
              <div className="flex items-baseline gap-1 mb-4">
                <span className={`text-xl font-bold ${codingMode ? 'text-emerald-600' : 'text-slate-400'}`}>
                  {codingMode ? `¥${product.sellingPrice.toFixed(2)}` : '???'}
                </span>
                {!codingMode && <span className="text-xs text-slate-400">(需查询)</span>}
              </div>
            </div>
            
            <button 
              onClick={() => handleScan(product)}
              disabled={isCheckingPrice === product.id}
              className={`w-full py-2.5 px-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                codingMode 
                  ? 'bg-blue-50 text-blue-600 hover:bg-blue-100' 
                  : 'bg-orange-50 text-orange-600 hover:bg-orange-100'
              }`}
            >
              {isCheckingPrice === product.id ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  查询中...
                </>
              ) : codingMode ? (
                <>
                  <Scan className="w-4 h-4" />
                  扫描
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  查价
                </>
              )}
            </button>
          </motion.div>
        ))}
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {scannedProduct && (
          <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-3xl shadow-xl max-w-md w-full overflow-hidden"
            >
              <div className={`${codingMode ? 'bg-slate-900' : 'bg-orange-500'} p-6 text-white transition-colors duration-500`}>
                <div className="flex items-center gap-2 mb-2 opacity-80">
                  {codingMode ? <Scan className="w-5 h-5" /> : <Search className="w-5 h-5" />}
                  <span className="font-mono text-sm font-bold">
                    {codingMode ? "扫描成功" : "人工查询结果"}
                  </span>
                </div>
                <h3 className="text-2xl font-bold">{scannedProduct.name}</h3>
                <p className="text-white/80 text-lg">{scannedProduct.brand}</p>
                {codingMode && <p className="font-mono text-emerald-400 text-sm mt-1">{scannedProduct.id}</p>}
              </div>
              
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-slate-50 rounded-xl">
                    <p className="text-xs text-slate-500 uppercase">价格</p>
                    <p className="text-lg font-bold text-slate-900">¥{scannedProduct.sellingPrice.toFixed(2)}</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl">
                    <p className="text-xs text-slate-500 uppercase">产地</p>
                    <p className="text-lg font-bold text-slate-900">{scannedProduct.origin}</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl">
                    <p className="text-xs text-slate-500 uppercase">有效期</p>
                    <p className="text-lg font-bold text-slate-900">{scannedProduct.expiryDate}</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl">
                    <p className="text-xs text-slate-500 uppercase">库存</p>
                    <p className="text-lg font-bold text-slate-900">{scannedProduct.shelfQuantity} 件</p>
                  </div>
                </div>

                <div className={`p-4 rounded-xl flex gap-3 items-start ${codingMode ? 'bg-blue-50' : 'bg-orange-50'}`}>
                  <Info className={`w-5 h-5 mt-0.5 shrink-0 ${codingMode ? 'text-blue-600' : 'text-orange-600'}`} />
                  <p className={`text-sm ${codingMode ? 'text-blue-800' : 'text-orange-800'}`}>
                    {codingMode 
                      ? "条形码 (ID) 是让计算机在数据库中瞬间找到所有这些信息的“钥匙”。"
                      : "没有编码，我们需要人工查找商品信息，这非常耗时且容易出错。"}
                  </p>
                </div>

                <div className="flex gap-3 mt-6">
                  <button 
                    onClick={() => setScannedProduct(null)}
                    className="flex-1 py-3 px-4 bg-slate-100 text-slate-700 rounded-xl font-medium hover:bg-slate-200 transition-colors"
                  >
                    关闭
                  </button>
                  <button 
                    onClick={() => handleAddToCart(scannedProduct)}
                    disabled={scannedProduct.shelfQuantity === 0}
                    className="flex-1 py-3 px-4 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200"
                  >
                    加入购物车
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Checkout Modal */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              className="bg-white rounded-3xl shadow-xl max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-xl font-bold text-slate-800">购物车</h3>
                {!isProcessingPayment && (
                  <button onClick={() => setIsCheckoutOpen(false)} className="text-slate-400 hover:text-slate-600">关闭</button>
                )}
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-10 text-slate-400">
                    <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-20" />
                    <p>购物车是空的</p>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex justify-between items-center bg-slate-50 p-4 rounded-xl">
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-slate-900">{item.name}</p>
                          <span className="text-xs text-slate-500 bg-white px-1.5 py-0.5 rounded border border-slate-200">{item.brand}</span>
                        </div>
                        <p className="text-sm text-slate-500">¥{item.sellingPrice.toFixed(2)} x {item.quantity}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <p className="font-bold text-slate-900">¥{(item.sellingPrice * item.quantity).toFixed(2)}</p>
                        {!isProcessingPayment && (
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="p-6 border-t border-slate-100 bg-slate-50">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-slate-500">总计</span>
                  <span className="text-3xl font-bold text-slate-900">¥{cartTotal.toFixed(2)}</span>
                </div>
                
                {isProcessingPayment ? (
                  <div className="w-full py-4 bg-orange-100 text-orange-700 rounded-xl font-bold text-lg flex items-center justify-center gap-3">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    {codingMode ? "处理中..." : "人工计算价格中..."}
                  </div>
                ) : (
                  <button 
                    onClick={handleCheckout}
                    disabled={cart.length === 0}
                    className={`w-full py-4 text-white rounded-xl font-bold text-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg ${
                      codingMode 
                        ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200' 
                        : 'bg-orange-500 hover:bg-orange-600 shadow-orange-200'
                    }`}
                  >
                    {codingMode ? "快速支付" : "人工结账 (较慢)"}
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Receipt Modal */}
      <AnimatePresence>
        {showReceipt && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="bg-white rounded-none shadow-2xl max-w-sm w-full overflow-hidden relative"
              style={{ filter: 'drop-shadow(0 20px 13px rgba(0,0,0,0.1))' }}
            >
              <div className="absolute top-0 left-0 right-0 h-4 bg-slate-800" style={{ clipPath: 'polygon(0% 0%, 5% 100%, 10% 0%, 15% 100%, 20% 0%, 25% 100%, 30% 0%, 35% 100%, 40% 0%, 45% 100%, 50% 0%, 55% 100%, 60% 0%, 65% 100%, 70% 0%, 75% 100%, 80% 0%, 85% 100%, 90% 0%, 95% 100%, 100% 0%)' }}></div>
              
              <div className="p-8 pt-12 text-center">
                <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-1">支付成功！</h3>
                <p className="text-slate-500 text-sm mb-6">
                  {codingMode ? "交易处理极快" : "人工结账耗时较长"}
                </p>
                
                <div className="border-t border-b border-dashed border-slate-300 py-4 mb-6 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">日期</span>
                    <span className="font-mono text-slate-900">{new Date().toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">模式</span>
                    <span className={`font-bold ${codingMode ? 'text-emerald-600' : 'text-orange-600'}`}>
                      {codingMode ? '自动编码' : '人工处理'}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm pt-2 font-bold text-lg">
                    <span className="text-slate-900">实付金额</span>
                    <span className="text-slate-900">¥{cartTotal.toFixed(2)}</span>
                  </div>
                </div>

                <button 
                  onClick={() => setShowReceipt(false)}
                  className="w-full py-3 bg-slate-900 text-white rounded-lg font-bold hover:bg-slate-800 transition-colors"
                >
                  关闭小票
                </button>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-4 bg-white" style={{ clipPath: 'polygon(0% 100%, 5% 0%, 10% 100%, 15% 0%, 20% 100%, 25% 0%, 30% 100%, 35% 0%, 40% 100%, 45% 0%, 50% 100%, 55% 0%, 60% 100%, 65% 0%, 70% 100%, 75% 0%, 80% 100%, 85% 0%, 90% 100%, 95% 0%, 100% 100%)' }}></div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
