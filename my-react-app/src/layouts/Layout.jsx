import { Outlet, NavLink } from "react-router-dom";
import "./Layout.css";
import Header from "../components/auth/Header";
// import { useThemeStore } from "../store/useThemeStore";

const Layout = () => {
  
  return (
  <div className="max-w-4xl mx-auto m-4 p-4 bg-white dark:bg-slate-600 shadow-sm border border-gray-100 dark:border-slate-800 rounded-4xl transition-colors">        
      <Header />

      <main className="min-h-100 m-2 p-8 bg-white dark:bg-slate-400 border border-gray-100 dark:border-slate-700 shadow-inner rounded-[2.5rem] dark:text-gray-200">
        <Outlet />
      </main>

      <footer className="mt-12 p-8 bg-gray-50 dark:bg-slate-600 rounded-4xl text-center border border-gray-100 dark:border-slate-700">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold">Customer Support</p>
          <p className="text-2xl font-black text-gray-500">1234-5678</p>
        </div>
        <div className="mt-6 pt-6 border-t border-gray-200/50 text-xs text-gray-400">
          <p>© 2026 MyShop Corp. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
