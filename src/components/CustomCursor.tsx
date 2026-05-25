import { useEffect, useState } from 'react';
import { motion, useMotionValue } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

export function CustomCursor() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const location = useLocation();

  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const isSealmatics = location.pathname === '/sealmatics';

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('button') || 
        target.closest('a') ||
        target.classList.contains('cursor-pointer') ||
        target.getAttribute('role') === 'button'
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{
        x: mouseX,
        y: mouseY,
        left: -28,
        top: -28,
      }}
      className="fixed pointer-events-none z-[9999] hidden md:block"
      animate={{
        scale: isPressed ? 0.8 : isHovering ? 1.4 : 1,
        opacity: 1,
      }}
      transition={{
        scale: { type: 'spring', stiffness: 300, damping: 20 },
      }}
    >
      <div className={cn(
        "w-14 h-14 rounded-full overflow-hidden border-2 shadow-xl bg-white dark:bg-slate-900 transition-colors duration-300",
        isSealmatics ? "border-orange" : "border-orange/50"
      )}>
        <img 
          src={isSealmatics ? "/sealcur.png" : "/GEOMATICS LOGO_page-0001.jpg"} 
          alt="Cursor Logo" 
          className={cn(
            "w-full h-full object-contain p-1 transition-all",
            !isSealmatics && "dark:invert dark:hue-rotate-180"
          )}
        />
      </div>
    </motion.div>
  );
}
