import React from "react";
import  {FlipWords}  from "@/components/ui/flip-words";

export function FlipWordsComponent() {
  const words = ["المتقدمة", "المتطورة", "سهلة الاستخدام", "التحكم في المتجر"];

  return (
    <div className=" flex justify-center items-center ">
      <div className="text-3xl  md:text-4xl font-normal ">
        لوحة تحكم
        <FlipWords words={words} /> <br />
      </div>
    </div>
  );
}
