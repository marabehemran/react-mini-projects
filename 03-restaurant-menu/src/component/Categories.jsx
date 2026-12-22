import React from "react";

function Categories({ filterByCategory }) {
  const onFilter = (cat) => {
    filterByCategory(cat);
  };
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          filterByCategory
          <span className="font-bold text-restaurant-600">قائمتنا</span>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            اختر ما يناسب ذوقك
          </h2>
          <p className="mt-3 text-slate-500">
            استخدم التصنيفات أو البحث للوصول إلى الوجبة التي تريدها.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" id="filters">
          <button  onClick={() => {
              onFilter("الكل");
            }}
            data-filter="all"
            className="filter-btn rounded-2xl bg-restaurant-500 px-5 py-3 font-bold text-white shadow-lg shadow-restaurant-500/20"
          >
            الكل
          </button>
          <button
            onClick={() => {
              onFilter("افطار");
            }}
            data-filter="breakfast"
            className="filter-btn rounded-2xl border border-slate-200 bg-white px-5 py-3 font-bold text-slate-600 transition hover:border-restaurant-300 hover:text-restaurant-600"
          >
            افطار
          </button>
          <button
            onClick={() => {
              onFilter("غدا");
            }}
            data-filter="lunch"
            className="filter-btn rounded-2xl border border-slate-200 bg-white px-5 py-3 font-bold text-slate-600 transition hover:border-restaurant-300 hover:text-restaurant-600"
          >
            غداء
          </button>
          <button
            onClick={() => {
              onFilter("عشاء");
            }}
            data-filter="dinner"
            className="filter-btn rounded-2xl border border-slate-200 bg-white px-5 py-3 font-bold text-slate-600 transition hover:border-restaurant-300 hover:text-restaurant-600"
          >
            عشاء
          </button>
        </div>
      </div>
    </div>
  );
}

export default Categories;
