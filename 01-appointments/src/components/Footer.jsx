import React from "react";

const Footer = ({deleteData,viewData}) => {
  return (
    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      <button onClick={viewData} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary-600 px-6 py-3 text-base font-bold text-white shadow-lg shadow-primary-600/20 transition hover:-translate-y-0.5 hover:bg-primary-700 focus:outline-none focus:ring-4 focus:ring-primary-100">
        عرض جميع المواعيد
      </button>

      <button onClick={deleteData} className="inline-flex items-center justify-center gap-2 rounded-2xl border border-rose-200 bg-white px-6 py-3 text-base font-bold text-rose-600 shadow-sm transition hover:-translate-y-0.5 hover:bg-rose-50 focus:outline-none focus:ring-4 focus:ring-rose-100">
        مسح جميع المواعيد
      </button>
    </div>
  );
};

export default Footer;
