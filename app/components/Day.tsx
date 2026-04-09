import clsx from "clsx";

export default function Day({
  day,
  isCurrentMonth,
  isStart,
  isEnd,
  isInRange,
  onClick,
}: any) {
  const isToday =
    new Date().toDateString() === day.toDateString();

  return (
    <div
      onClick={() => onClick(day)}
      className={clsx(
  "flex items-center justify-center",
  "h-12 md:h-14 rounded-lg text-sm md:text-base",
  "transition-all duration-200 cursor-pointer",
  "text-black",   // 👈 force black text

  isToday && "border border-blue-400",

  isStart && "bg-blue-500 text-white rounded-l-full",
  isEnd && "bg-blue-500 text-white rounded-r-full",

  isInRange && "bg-blue-200 text-black",

  "hover:bg-blue-100"
)}
    >
      {day.getDate()}
    </div>
  );
}