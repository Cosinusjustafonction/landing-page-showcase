
import { motion, type HTMLMotionProps } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'white';
  size?: 'sm' | 'md' | 'lg';
  withArrow?: boolean;
  children?: React.ReactNode;
}
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  withArrow = false,
  ...props
}: ButtonProps) {
  const baseStyles =
  'inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  const variants = {
    primary:
    'bg-[#0EA5E9] text-white hover:bg-[#0284C7] focus:ring-[#0EA5E9] shadow-lg shadow-teal-500/20',
    secondary: 'bg-navy-900 text-white hover:bg-navy-800 focus:ring-navy-900',
    outline:
    'bg-transparent border border-gray-200 text-navy-900 hover:border-navy-900 focus:ring-gray-200',
    white: 'bg-white text-navy-900 hover:bg-gray-50 focus:ring-white shadow-lg'
  };
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };
  return (
    <motion.button
      whileHover={{
        scale: 1.02
      }}
      whileTap={{
        scale: 0.98
      }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}>

      {children}
      {withArrow && <ArrowRight className="ml-2 h-4 w-4" />}
    </motion.button>);

}