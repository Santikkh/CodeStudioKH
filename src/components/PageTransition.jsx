import { motion } from 'framer-motion';

export default function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }} // ចាប់ផ្តើម
      animate={{ opacity: 1, x: 0 }} // ពេលបង្ហាញ
      exit={{ opacity: 0, x: -100 }} // ពេលចេញ
      transition={{ duration: 0.5 }} // ល្បឿន
      className="min-h-screen"
    >
      {children}
    </motion.div>
  );
}
