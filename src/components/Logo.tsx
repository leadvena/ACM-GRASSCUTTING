import { Tractor } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="bg-acm-lime p-2 rounded-r-2xl rounded-bl-2xl rotate-3 shadow-lg border-2 border-black">
        <Tractor className="w-8 h-8 md:w-10 md:h-10 text-black -rotate-3" />
      </div>
      <div className="flex flex-col">
        <span className="font-heading text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white leading-none">
          ACM
        </span>
        <span className="text-acm-lime font-bold uppercase text-xs md:text-sm tracking-widest leading-none mt-1">
          Property Services
        </span>
      </div>
    </div>
  );
}
