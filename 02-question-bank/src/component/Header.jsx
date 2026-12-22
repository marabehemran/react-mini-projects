import React from 'react'

const Header = () => {
  return (
    <div className="border-b border-slate-100 bg-gradient-to-l from-brand-900 via-brand-800 to-brand-700 px-6 py-8 text-white sm:px-10">
  <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
    <div>
      <span className="mb-3 inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-medium">
        لوحة الإدارة
      </span>
      <h1 className="text-3xl font-extrabold sm:text-4xl">
        الأسئلة والأجوبة الشائعة
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
        أضف الأسئلة ورتّبها وعدّلها بسهولة من واجهة واضحة وحديثة.
      </p>
    </div>

    <div className="grid h-20 w-20 shrink-0 place-items-center rounded-3xl bg-white/10 ring-1 ring-white/20">
      <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
        <path stroke-linecap="round" stroke-linejoin="round" d="M8.625 9.75a3.375 3.375 0 1 1 6.75 0c0 2.25-3.375 2.25-3.375 4.5" />
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 18.75h.008v.008H12v-.008Z" />
        <circle cx="12" cy="12" r="9.25" />
      </svg>
    </div>
  </div>
</div>
  )
}

export default Header
