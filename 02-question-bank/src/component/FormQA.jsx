import React, { useState } from "react";

const FormQA = ({ onAdd }) => {
  const [qu, setQu] = useState("");
  const [an, setAn] = useState("");

  const addNewItem = (e) => {
    e.preventDefault();
    setQu("");
    setAn("");
    onAdd({
      id: Math.random(),
      q: qu,
      a: an,
    });
  };
  return (
    <div className="p-5 sm:p-8 lg:p-10">
      <form
        id="faqForm"
        className="rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:p-6"
      >
        <div className="grid gap-4 lg:grid-cols-[1fr_1fr_auto] lg:items-end">
          <label className="block">
            <span className="mb-2 block text-sm font-bold text-slate-700">
              السؤال
            </span>
            <div className="relative">
              <svg
                className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <circle cx="12" cy="12" r="9" />
                <path
                  stroke-linecap="round"
                  d="M9.8 9a2.3 2.3 0 1 1 3.9 1.65c-.9.85-1.7 1.2-1.7 2.35"
                />
                <path stroke-linecap="round" d="M12 17h.01" />
              </svg>
              <input
                onChange={(e) => {
                  setQu(e.target.value);
                }}
                value={qu}
                id="questionInput"
                type="text"
                placeholder="اكتب السؤال هنا..."
                className="h-14 w-full rounded-2xl border border-slate-200 bg-white pr-12 pl-4 outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
              />
            </div>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-bold text-slate-700">
              الإجابة
            </span>
            <div className="relative">
              <svg
                className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M8 10h8M8 14h5"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M6 20l-2 1 1-3.5A8 8 0 1 1 20 13a8 8 0 0 1-14 5Z"
                />
              </svg>
              <input
                onChange={(e) => {
                  setAn(e.target.value);
                }}
                value={an}
                id="answerInput"
                type="text"
                placeholder="اكتب الإجابة هنا..."
                className="h-14 w-full rounded-2xl border border-slate-200 bg-white pr-12 pl-4 outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
              />
            </div>
          </label>

          <button
            onClick={addNewItem}
            type="submit"
            className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-brand-800 px-7 font-bold text-white shadow-lg shadow-brand-900/15 transition hover:-translate-y-0.5 hover:bg-brand-900 active:translate-y-0"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.3"
            >
              <path stroke-linecap="round" d="M12 5v14M5 12h14" />
            </svg>
            إضافة
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormQA;
