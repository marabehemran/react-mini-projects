import React from "react";

const Header = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-16">
      <div className="overflow-hidden rounded-[32px] bg-gradient-to-l from-ink via-slate-900 to-restaurant-900 text-white shadow-card">
        <div className="grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-[1.15fr_.85fr] lg:p-14">
          <div>
            <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-restaurant-200">
              قائمة مختارة بعناية
            </span>
            <h1 className="mt-5 max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl">
              اختر وجبتك المفضلة واستمتع بطعم مختلف
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-white/70">
              وجبات طازجة، مكونات عالية الجودة، وتجربة بسيطة تساعدك في الوصول
              إلى طلبك بسرعة.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#menu"
                className="rounded-2xl bg-restaurant-500 px-6 py-3 font-bold transition hover:-translate-y-0.5 hover:bg-restaurant-600"
              >
                استعرض القائمة
              </a>
              <button className="rounded-2xl border border-white/15 bg-white/10 px-6 py-3 font-bold transition hover:bg-white/15">
                عروض اليوم
              </button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -left-5 -top-5 h-28 w-28 rounded-full bg-restaurant-400/30 blur-3xl"></div>
            <img
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=85"
              alt="وجبة مطعم"
              class="relative h-[330px] w-full rounded-[28px] object-cover shadow-2xl ring-1 ring-white/15"
            />
            <div className="absolute -bottom-5 right-5 rounded-2xl bg-white p-4 text-slate-900 shadow-xl">
              <p className="text-xs text-slate-500">متوسط التقييم</p>
              <p className="mt-1 font-extrabold">4.9 ⭐</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
