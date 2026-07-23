import { ChevronDown } from "lucide-react";

interface FilterButtonProps {
  label: string;
}

export default function FilterButton({
  label,
}: FilterButtonProps) {
  return (
    <button
      className="
      flex
      items-center
      gap-2
      rounded-lg
      border
      border-gray-200
      bg-white
      px-4
      py-2.5
      text-sm
      font-medium
      text-gray-700
      transition-all
      hover:border-blue-300
      hover:bg-blue-50
      "
    >
      {label}

      <ChevronDown size={16} />
    </button>
  );
}