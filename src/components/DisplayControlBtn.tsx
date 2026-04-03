import { useState } from "react";

export default function DisplayControlBtn({ handleClick }) {
  return (
    <button
      className="absolute top-[0.8rem] right-[0.8rem] h-[2.4rem] aspect-square rounded-full border-none bg-[#212529] text-[#dee2e6] text-[1.4rem] font-bold cursor-pointer z-[999]"
      onClick={handleClick}
    >
      {handleClick ? "–" : "+"}
    </button>
  );
}
