"use client";

import { useState } from "react";
import { ChevronDown, Check } from "lucide-react";

interface DropdownProps {
  label: string;
  options: string[];
}

export default function Dropdown({
  label,
  options,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(options[0]);

  return (
    <div className="relative">
      {/* Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="
          flex
          items-center
          justify-between
          gap-3
          min-w-[170px]
          rounded-lg
          border
          border-gray-200
          bg-white
          px-4
          py-2.5
          text-sm
          font-medium
          text-gray-700
          shadow-sm
          hover:border-blue-400
          hover:bg-blue-50
          transition
        "
      >
        <span>{selected}</span>

        <ChevronDown
          size={16}
          className={`transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className="
            absolute
            left-0
            mt-2
            w-full
            overflow-hidden
            rounded-xl
            border
            border-gray-200
            bg-white
            shadow-lg
            z-50
          "
        >
          {options.map((option) => (
            <button
              key={option}
              onClick={() => {
                setSelected(option);
                setIsOpen(false);
              }}
              className="
                flex
                w-full
                items-center
                justify-between
                px-4
                py-3
                text-left
                text-sm
                hover:bg-gray-100
              "
            >
              {option}

              {selected === option && (
                <Check
                  size={16}
                  className="text-blue-600"
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}