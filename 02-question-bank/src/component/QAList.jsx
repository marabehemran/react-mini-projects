import * as React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import DeleteIcon from "@mui/icons-material/Delete";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";

const QAList = ({ data, DeleteItems, deleteOneItem }) => {
  const deleteAllItem = () => {
    data.splice(0, data.length);
    DeleteItems();
  };
  const onDeleteItem = (id) => {
    if (data.length > 0) {
      const index = data.findIndex((item) => {
        return item.id === id;
      });
      data.splice(index, 1);
      deleteOneItem(data);
    }
  };

  return (
    <div className="p-5 sm:p-8 lg:p-10">
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">
            قائمة الأسئلة
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            اضغط على السؤال لإظهار الإجابة.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-600">
          <span id="faqCount">{data.length}</span>
          <span>أسئلة</span>
        </div>
      </div>

      {data.length > 0 ? (
        data.map((item) => {
          return (
            <Accordion
              key={item.id}
              defaultExpanded
              className="my-3 !overflow-hidden !rounded-2xl !border border-slate-300 !bg-white !transition hover:border-brand-300 !hover:shadow-md"
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography component="span">{item.q}</Typography>
              </AccordionSummary>
              <hr className="border-slate-300 py-2" />
              <AccordionDetails>
                <Typography className="flex gap-5 items-center justify-between ">
                  <p>{item.a}</p>
                  <button
                    onClick={() => {
                      onDeleteItem(item.id);
                    }}
                    className="flex gap-2 py-1 px-4 rounded-2xl  transform transition border border-red-200 bg-red-50 font-bold text-red-600 hover:bg-red-100"
                  >
                    <DeleteIcon />
                    مسح
                  </button>
                </Typography>
              </AccordionDetails>
            </Accordion>
          );
        })
      ) : (
        <h2 className="p-2 font-bold text-2xl max-w-40 mx-auto">
          لا يوجد اسئلة
        </h2>
      )}

      {data.length > 0 ? (
        <button
          onClick={deleteAllItem}
          id="deleteAll"
          type="button"
          className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-2xl border border-red-200 bg-red-50 font-bold text-red-600 transition hover:bg-red-100"
        >
          <DeleteForeverIcon />
          مسح الكل
        </button>
      ) : (
        <h2></h2>
      )}
    </div>
  );
};

export default QAList;
