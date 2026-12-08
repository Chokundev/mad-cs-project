"use client";

import { useState } from "react";

export default function QuantityPicker() {
  // TODO C2-1: สร้าง state ชื่อ qty ค่าเริ่มต้น 0 (และ setQty)

  return (
    <div className="mt-3 flex items-center gap-3">
      {/* TODO C2-2: ปุ่ม − : กดแล้วลด qty ทีละ 1 แต่ต้องไม่ต่ำกว่า 0 */}
      <span className="w-6 text-center font-medium">{/* TODO C2-3: แสดง qty */}</span>
      {/* TODO C2-4: ปุ่ม + : กดแล้วเพิ่ม qty ทีละ 1 */}
    </div>
  );
}
