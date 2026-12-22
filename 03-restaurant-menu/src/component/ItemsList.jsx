import React from "react";
import { Fade } from "react-awesome-reveal";

function ItemsList({ itemsData }) {
  return (
    <Fade>
      <div className="mx-auto max-w-7xl px-4 py-10  mt-9 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {itemsData.length > 0 ? (
          itemsData.map((items) => {
            return (
              <article className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-card transition hover:-translate-y-1">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={items.imgUrl}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-restaurant-600 shadow">
                    {items.title}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <p className="whitespace-nowrap text-lg font-extrabold text-restaurant-600">
                      {items.price}
                    </p>
                    <div className="flex flex-col items-end">
                      <h3 className="text-x font-extrabold text-slate-900 ">
                        فطور شرقي
                      </h3>
                      <p className="mt-2 text-sm  text-slate-500">
                        {items.description}
                      </p>
                    </div>
                  </div>
                  <button className="mt-5 w-full rounded-2xl bg-slate-100 py-3 font-bold text-slate-700 transition hover:bg-restaurant-500 hover:text-white">
                    عرض التفاصيل
                  </button>
                </div>
              </article>
            );
          })
        ) : (
          <></>
        )}
      </div>
    </Fade>
  );
}

export default ItemsList;
