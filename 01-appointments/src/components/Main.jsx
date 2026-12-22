import React from "react";

const Main = ({ person }) => {
  return (
    <div className="bg-white rounded-2xl h-120 mt-7 overflow-scroll scroll-auto">
      <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <h2 className="text-xl font-bold text-slate-900">مواعيد اليوم</h2>
          <p className="mt-1 text-sm text-slate-500">آخر تحديث قبل دقيقتين</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-sm font-semibold text-emerald-700">
            5 مواعيد مؤكدة
          </span>
        </div>
      </div>

      <div className="divide-y divide-slate-100">
        {person.length > 0 ? (
          person.map((item) => {
            return (
              <article
                key={item.id}
                className="group flex flex-col gap-4 px-5 py-5 transition hover:bg-slate-50/80 sm:flex-row sm:items-center sm:justify-between sm:px-8"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-100 to-orange-100 text-lg font-extrabold text-rose-700 ring-4 ring-white shadow-sm">
                    <img src={item.profileImage} className="w-full h-full rounded-2xl" alt="" />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {item.name}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
                      <span>{item.date}</span>
                      <span className="hidden h-1 w-1 rounded-full bg-slate-300 sm:block"></span>
                      <span>{item.detales}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 sm:opacity-0 sm:transition sm:group-hover:opacity-100">
                  <button className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700">
                    التفاصيل
                  </button>
                  <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                    مؤكد
                  </span>
                </div>
              </article>
            );
          })
        ) : (
          <div className="text-3xl font-bold flex justify-center pt-2">لا يوجد مواعيد لعرضها</div>
        )}
      </div>
    </div>
  );
};

export default Main;
