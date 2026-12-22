import React from "react";

const Header = ({person}) => {
  return (
    <div>
      <div className="pt-7">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary-50 px-4 py-2 text-sm font-semibold text-primary-700">
          <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
          جدول العيادة
        </span>
      </div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            لديك اليوم
            <span className="text-primary-600 "> {person.length} مواعيد</span>
          </h1>
          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            يمكنك عرض تفاصيل المرضى وإدارة مواعيد اليوم بسهولة.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <p className="text-xs font-medium text-slate-400">تاريخ اليوم</p>
          <p className="mt-1 font-bold text-slate-700">الثلاثاء، 4 أغسطس</p>
        </div>
      </div>
    </div>
  );
};

export default Header;
