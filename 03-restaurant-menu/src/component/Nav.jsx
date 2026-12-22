import React, { useState } from "react";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import SearchIcon from "@mui/icons-material/Search";
import MenuIcon from "@mui/icons-material/Menu";

const Nav = ({ filterBySearch }) => {
  const [searchVal, SetSearchVal] = useState("");

  const onSearch = (e) => {
    e.preventDefault();
    filterBySearch(searchVal);
    SetSearchVal("");
  };

  return (
    <div className="sticky top-0 z-40 border-b border-white/10 bg-ink/95 text-white backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-4 py-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-restaurant-500 shadow-lg shadow-restaurant-500/20">
            <RestaurantIcon />
          </div>
          <div>
            <p className="text-xl font-extrabold">مطعم جديد</p>
            <p className="text-xs text-white/60">طعم يستحق التجربة</p>
          </div>
        </a>

        <form
          id="searchForm"
          className="hidden w-full max-w-md items-center gap-2 md:flex"
        >
          <div className="relative flex-1">
            <SearchIcon className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              onChange={(e) => {
                SetSearchVal(e.target.value);
              }}
              value={searchVal}
              id="searchInput"
              type="search"
              placeholder="ابحث عن وجبتك..."
              className="h-12 w-full rounded-2xl border border-white/10 bg-white/10 pr-12 pl-4 text-sm text-white outline-none transition placeholder:text-white/45 focus:border-restaurant-400 focus:bg-white/15"
            />
          </div>
          <button
            onClick={onSearch}
            type="submit"
            className="h-12 rounded-2xl bg-restaurant-500 px-6 font-bold transition hover:bg-restaurant-600"
          >
            ابحث
          </button>
        </form>

        <button
          className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 md:hidden"
          aria-label="القائمة"
        >
          <MenuIcon />
        </button>
      </div>
    </div>
  );
};

export default Nav;
