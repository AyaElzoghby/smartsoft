// import { PhotoIcon, UserCircleIcon } from '@heroicons/react/24/solid'

import React, { useState } from "react";
import Tabs from "./Tabs"; // تأكد من مسار الملف حسب مكانه
import Checkbox from "@mui/material/Checkbox";

const contentsData = [
  {
    tab_title: "معلومات",
    tab_contents: (
      <div
        className="grid grid-cols-1  gap-x-6 gap-y-4 sm:grid-cols-6"
        dir="rtl"
      >
        <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
          <label
            htmlFor="TxtAdress1"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            عنوان 1{" "}
          </label>
          <input
            id="TxtAdress1"
            name="TxtAdress1"
            type="text"
            placeholder="عنوان 1"
            className="col-span-9 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />{" "}
        </div>
        <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
          <label
            htmlFor="TxtAdress2"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            عنوان 2{" "}
          </label>
          <input
            id="TxtAdress2"
            name="TxtAdress2"
            type="text"
            placeholder="عنوان 2"
            className="col-span-9 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />{" "}
        </div>
        <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
          <label
            htmlFor="TxtFax"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            فاكس{" "}
          </label>
          <input
            id="TxtFax"
            name="TxtFax"
            type="text"
            placeholder="فاكس"
            className="col-span-9 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />
        </div>
        <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
          <label
            htmlFor="TxtTel"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            هاتف
          </label>
          <input
            id="TxtTel"
            name="TxtTel"
            type="number"
            placeholder="هاتف"
            className="col-span-9 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />
        </div>
        <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
          <label
            htmlFor="TxtMobile"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            جوال
          </label>
          <input
            id="TxtMobile"
            name="TxtMobile"
            type="number"
            placeholder="جوال"
            className="col-span-9 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />
        </div>
        <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
          <label
            htmlFor="TxtEmail"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            بريد إلكتروني{" "}
          </label>
          <input
            id="TxtEmail"
            name="TxtEmail"
            type="email"
            placeholder="بريد إلكتروني"
            className="col-span-9 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />
        </div>
        <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
          <label
            htmlFor="TxtVatNo"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            رقم ضريبي{" "}
          </label>
          <input
            id="TxtVatNo"
            name="TxtVatNo"
            type="number"
            placeholder="رقم ضريبي"
            className="col-span-9 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />
        </div>
        <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
          <label
            htmlFor="TxtAccDate"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            تاريخ الحساب{" "}
          </label>
          <input
            id="TxtAccDate"
            name="TxtAccDate"
            type="date"
            placeholder=" تاريخ الحساب"
            className="col-span-9 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />
        </div>
      </div>
    ),
  },
  {
    tab_title: "الرصيد الافتتاحى",
    tab_contents: (
      <div
        className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-6"
        dir="rtl"
      >
        <div className="col-span-full  text-center items-center gap-x-6 ">
          <p className="text-sm/6 font-medium  text-gray-900">
            الرصيد الافتتاحى للحساب بالعمله الاساسيه{" "}
          </p>
        </div>
        <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
          <label
            htmlFor="TxtAdress2"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            مدين{" "}
          </label>
          <input
            id="TxtAdress2"
            name="TxtAdress2"
            type="text"
            placeholder="مدين"
            className="col-span-3 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />{" "}
          <label
            htmlFor="TxtFax"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            دائن
          </label>
          <input
            id="TxtFax"
            name="TxtFax"
            type="text"
            placeholder="دائن"
            className="col-span-3 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />
        </div>
        <div className="col-span-full  text-center items-center gap-x-6 ">
          <p className="text-sm/6 font-medium  text-gray-900">
            العملات الاجنبيه و الرصيد الافتتاحى بها{" "}
          </p>
        </div>
        <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
          <label
            htmlFor="Txtparaccname"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            اختر العمله{" "}
          </label>
          <select
            id="Combtype0"
            name="Combtype0"
            autoComplete="country-name"
            value={"roomId"}
            //   onChange={e => setRoomId(e.target.value)}
            className="col-span-9 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          >
            <option value="real">ريال</option>
            <option value="denar">دينار</option>
            <option value="eg">جنيه</option>
          </select>
          {/* <ChevronDownIcon
                  aria-hidden="true"
                  className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-500 sm:size-4"
                /> */}
        </div>
        <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
          <label
            htmlFor="TxtAdress2"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            مدين{" "}
          </label>
          <input
            id="TxtAdress2"
            name="TxtAdress2"
            type="text"
            placeholder="مدين"
            className="col-span-3 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />{" "}
          <label
            htmlFor="TxtFax"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            دائن
          </label>
          <input
            id="TxtFax"
            name="TxtFax"
            type="text"
            placeholder="دائن"
            className="col-span-3 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />
        </div>
      </div>
    ),
  },
  {
    tab_title: "التحكم بالحساب",
    tab_contents: (
      <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-6">
        <div
          className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between"
          dir="rtl"
        >
          <label
            htmlFor="TxtFax"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            حد الائتمان
          </label>
          <input
            id="TxtAdress2"
            name="TxtAdress2"
            type="text"
            placeholder="مدين"
            className="col-span-4 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />{" "}
          <input
            id="TxtFax"
            name="TxtFax"
            type="text"
            placeholder="دائن"
            className="col-span-4 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />
        </div>

        <div
          className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between"
          dir="rtl"
        >
          {" "}
          <label
            htmlFor="Txtparaccname"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            الاطلاع على{" "}
          </label>
          <select
            id="Combtype0"
            name="Combtype0"
            autoComplete="country-name"
            value={"roomId"}
            //   onChange={e => setRoomId(e.target.value)}
            className="col-span-9 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          >
            <option value="real">عام</option>
            <option value="denar">رئيسي</option>
            <option value="eg">قطاع</option>
          </select>
          {/* <ChevronDownIcon
                  aria-hidden="true"
                  className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-500 sm:size-4"
                /> */}
        </div>
        <div className="col-span-full flex items-center gap-x-6 " dir="rtl">
          <Checkbox id="ChkMobileMssg" />
          <label
            htmlFor="TxtAdress2"
            className="text-sm/6 font-medium text-gray-900"
          >
            اخطار العميل عند تعدى حد الائتمان بالايميل{" "}
          </label>
        </div>
        <div className="col-span-full flex items-center gap-x-6 " dir="rtl">
          <Checkbox id="ChkAccStop" />
          <label
            htmlFor="TxtAdress2"
            className="text-sm/6 font-medium text-gray-900"
          >
            ايقاف التعامل مع الحساب{" "}
          </label>
        </div>
        <div className="col-span-full flex items-center gap-x-6 " dir="rtl">
          <input
            id="TxtAccStop"
            name="TxtAccStop"
            type="text"
            placeholder="سبب  ايقاف التعامل مع الحساب"
            className=" min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />
        </div>
        <div className="col-span-full flex items-center gap-x-6 " dir="rtl">
          <Checkbox id="ChkAccNotes" />
          <label
            htmlFor="TxtAdress2"
            className="text-sm/6 font-medium text-gray-900"
          >
            ملاحظات التعامل مع الحساب{" "}
          </label>
        </div>
        <div className="col-span-full flex items-center gap-x-6 " dir="rtl">
          <input
            id="TxtAccNotes"
            name="TxtAccNotes"
            type="text"
            placeholder="  ملاحظات التعامل مع الحساب"
            className=" min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />
        </div>
        <div className="col-span-full flex items-center gap-x-6 " dir="rtl">
          <Checkbox id="ChkCostNeeded " />
          <label
            htmlFor="TxtAdress2"
            className="text-sm/6 font-medium text-gray-900"
          >
            يلزم ربط الحساب مع مركز التكلفه{" "}
          </label>
        </div>
      </div>
    ),
  },
  {
    tab_title: "معلومات#1",
    tab_contents: (
      <div
        className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-6"
        dir="rtl"
      >
        <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
          <label
            htmlFor="TxtCountry"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            البلد/الرمز{" "}
          </label>
          <input
            id="TxtCountry"
            name="TxtCountry"
            type="number"
            placeholder="000 0000 000"
            className="col-span-6 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />{" "}
          <input
            id="TxtCountrySign"
            name="TxtCountrySign"
            type="number"
            placeholder="+00"
            className="col-span-3 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />{" "}
        </div>
        <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
          <label
            htmlFor="TxtCntSubEnƟty"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            منطقه/محافظه{" "}
          </label>
          <input
            id="TxtCntSubEnƟty"
            name="TxtCntSubEnƟty"
            type="text"
            placeholder=" ادخل المنطقه"
            className="col-span-9 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />{" "}
        </div>
        <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
          <label
            htmlFor="TxtPostalZone"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            رقم بريدى{" "}
          </label>
          <input
            id="TxtPostalZone"
            name="TxtPostalZone"
            type="number"
            placeholder="الرقم البريدى"
            className="col-span-3 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />
          <label
            htmlFor="TxtBuildNo"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            رقم المبنى{" "}
          </label>
          <input
            id="TxtBuildNo"
            name="TxtBuildNo"
            type="text"
            placeholder="رقم المبنى"
            className="col-span-3 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />
        </div>
        <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
          <label
            htmlFor="TxtCity"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            المدينه
          </label>
          <input
            id="TxtCity"
            name="TxtCity"
            type="text"
            placeholder="المدينه"
            className="col-span-9 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />
        </div>
        <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
          <label
            htmlFor="TxtCityDiv"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            الحي
          </label>
          <input
            id="TxtCityDiv"
            name="TxtCityDiv"
            type="text"
            placeholder="الحي"
            className="col-span-9 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />
        </div>
        <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
          <label
            htmlFor="TxtPlotId"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            PIot ID{" "}
          </label>
          <input
            id="TxtPlotId"
            name="TxtPlotId"
            type="number"
            placeholder=" PIot ID"
            className="col-span-9 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />
        </div>
        <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
          <label
            htmlFor="TxtCr"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            سجل تجارى{" "}
          </label>
          <input
            id="TxtCr"
            name="TxtCr"
            type="number"
            placeholder=" سجل تجارى"
            className="col-span-9 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />
        </div>
        <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
          <label
            htmlFor="TxtStretName"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            اسم الشارع{" "}
          </label>
          <input
            id="TxtStretName"
            name="TxtStretName"
            type="text"
            placeholder=" اسم الشارع "
            className="col-span-9 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />
        </div>
        <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
          <label
            htmlFor="TxtAddStretName"
            className="col-span-3 text-sm/6 font-medium text-gray-900"
          >
            شارع اضافي{" "}
          </label>
          <input
            id="TxtAddStretName"
            name="TxtAddStretName"
            type="text"
            placeholder="   شارع اضافي  "
            className="col-span-9 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
          />
        </div>
      </div>
    ),
  },
];

export default function Example() {
  return (
    <form>
      <div>
        <div className="border-b border-gray-900/10 pb-12">
          <div className=" grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
            <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
              <label
                htmlFor="Txtaccno"
                className="col-span-4 text-sm/6 font-medium text-gray-900"
              >
                رقم الحساب
              </label>
              <input
                id="Txtaccno"
                name="Txtaccno"
                type="number"
                placeholder="Txtaccno"
                className="col-span-8 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
              />{" "}
            </div>

            <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
              <label
                htmlFor="Txtaccar"
                className="col-span-4 text-sm/6 font-medium text-gray-900"
              >
                عربي / اسم الحساب
              </label>
              <input
                id="Txtaccar"
                name="Txtaccar"
                type="text"
                placeholder="Txtaccar"
                className="col-span-8 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
              />{" "}
            </div>
            <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
              <label
                htmlFor="Txtaccen"
                className="col-span-4 text-sm/6 font-medium text-gray-900"
              >
                انجليزى / اسم الحساب
              </label>
              <input
                id="Txtaccen"
                name="Txtaccen"
                type="text"
                placeholder="Txtaccen"
                className="col-span-8 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
              />{" "}
            </div>
            <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
              <label
                htmlFor="Txtparaccname"
                className="col-span-4 text-sm/6 font-medium text-gray-900"
              >
                الحساب الرئيسي
              </label>
              <input
                id="Txtparaccname"
                name="Txtparaccname"
                type="text"
                placeholder="Txtparaccname"
                className="col-span-8 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
              />{" "}
            </div>
            <div className="col-span-full grid grid-cols-12 flex items-center gap-x-6 justify-between">
              <label
                htmlFor="Txtparaccname"
                className="col-span-4 text-sm/6 font-medium text-gray-900"
              >
                نوع الحساب
              </label>
              <select
                id="Combtype0"
                name="Combtype0"
                autoComplete="country-name"
                value={"roomId"}
                //   onChange={e => setRoomId(e.target.value)}
                className="col-span-8 min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-1 border-gray-200 border-[1px] rounded focus:outline-gray-300 sm:text-sm/6"
              >
                <option value="1">عام</option>
                <option value="2">رئيسي</option>
                <option value="3">خاص</option>
              </select>
              {/* <ChevronDownIcon
                  aria-hidden="true"
                  className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-500 sm:size-4"
                /> */}
            </div>
          </div>
        </div>

        <div className="">
          <div>
            <Tabs contents={contentsData} />
          </div>
        </div>
      </div>

      {/* <div className="mt-6 flex items-center justify-end gap-x-6">
        <button type="button" className="text-sm/6 font-semibold text-gray-900">
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Save
        </button>
      </div> */}
    </form>
  );
}
