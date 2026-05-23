import { SiTiktok } from '@icons-pack/react-simple-icons';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-black text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-8 border-b border-zinc-800 pb-8">
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-4">
          <Logo />
          <p className="font-bold text-lg text-acm-lime uppercase tracking-widest mt-2">
            Efficient. Professional. Reliable.
          </p>
        </div>
        
        <div className="flex flex-col items-center md:items-end text-center md:text-right gap-2">
          <p className="text-xl font-bold">Call: <a href="tel:07836658695" className="hover:text-acm-lime transition-colors">07836 658695</a></p>
          <a 
            href="#" 
            className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
          >
            <SiTiktok className="w-5 h-5" />
            @acm_gardening_services
          </a>
          <p className="text-zinc-500 font-medium mt-2">
            Covering All of Belfast | Available 7 Days a Week
          </p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-8 text-center text-zinc-600 text-sm font-medium">
        &copy; {new Date().getFullYear()} ACM Grass Cutting & Rubbish Removals. All rights reserved.
      </div>
    </footer>
  );
}
