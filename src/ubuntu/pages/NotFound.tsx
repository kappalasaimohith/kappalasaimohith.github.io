import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Minus, X, Maximize2, Square } from "lucide-react";

interface UbuntuWindowHeaderProps {
  title: string;
  onClose?: () => void;
}

const UbuntuWindowHeader = ({ title, onClose }: UbuntuWindowHeaderProps) => (
  <div className="h-10 flex items-center justify-between px-4 select-none bg-[#2b0a1d] cursor-grab active:cursor-grabbing">
    <div className="flex items-center gap-2">
      <div className="w-3 h-3 rounded-sm bg-[#61afef]/60" />
      <span className="text-sm font-mono text-[#ffffff]/80">{title}</span>
    </div>
    <div className="flex items-center gap-2">
      <button className="w-5 h-5 rounded-full flex items-center justify-center bg-white/15 hover:bg-white/30 transition-colors cursor-pointer">
        <Minus className="w-3 h-3 text-white" />
      </button>
      <button className="w-5 h-5 rounded-full flex items-center justify-center bg-white/15 hover:bg-white/30 transition-colors cursor-pointer">
        <Maximize2 className="w-3 h-3 text-white" />
      </button>
      <button
        onClick={onClose}
        className="w-5 h-5 rounded-full flex items-center justify-center bg-red-600/50 hover:bg-red-600 transition-colors cursor-pointer"
      >
        <X className="w-3 h-3 text-white" />
      </button>
    </div>
  </div>
);

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  const handleClose = () => {
    window.location.href = "/";
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#300a24] text-white font-sans">
      <div className="relative w-full max-w-lg rounded-2xl shadow-xl overflow-hidden border border-[#5c2a4c] bg-[#3d0b35]">
        <UbuntuWindowHeader title="404 Not Found" onClose={handleClose} />
        <div className="p-8 text-center space-y-6">
          <h1 className="text-6xl font-extrabold text-[#ff5555] animate-pulse">404</h1>
          <p className="text-xl text-white">
            Oops! The page <span className="font-mono text-[#61afef]">{location.pathname}</span> was not found.
          </p>
          <a
            href="/"
            className="inline-block px-6 py-2 rounded-md bg-[#ff5555]/90 hover:bg-[#ff5555] transition-colors font-medium"
          >
            Return to Home
          </a>
        </div>
        <div className="px-6 py-3 bg-[#2e0b22] text-sm text-[#61afef] font-mono">
          damnnnnn!!!! you typin shit cuz there is no other page than homepage?? get yo ass back to homepage rn
        </div>
      </div>
    </div>
  );
};

export default NotFound;