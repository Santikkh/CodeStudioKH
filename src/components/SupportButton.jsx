import React from 'react';
import { FaHeart, FaTelegramPlane } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const SupportButtons = () => {
  const navigate = useNavigate();

  const handleSupportClick = () => {
    navigate('/support');
  };

  const handleTelegramClick = () => {
    window.open('https://t.me/reancode_it', '_blank');
  };

  return (
    <div className="fixed flex flex-col gap-4 bottom-6 left-6 z-50">
      {/* Support Me Button */}
      <motion.button
        onClick={handleSupportClick}
        className="flex items-center gap-3 bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 text-white font-semibold px-5 py-3 rounded-full shadow-lg relative overflow-hidden"
        whileHover={{
          scale: 1.1,
          boxShadow:
            '0px 0px 25px rgba(236,72,153,0.7), 0px 0px 35px rgba(239,68,68,0.7)',
        }}
        whileTap={{ scale: 0.95 }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {/* Pulse Glow Background */}
        <motion.div
          className="absolute inset-0 rounded-full opacity-30 z-0"
          style={{
            background: 'linear-gradient(90deg, #ec4899, #ef4444, #f97316)',
          }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.7, 0.3, 0.7] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <FaHeart className="relative z-10 text-xl" />
        <span className="relative z-10">Support Me</span>
      </motion.button>

      {/* Telegram Button */}
      <motion.button
        onClick={handleTelegramClick}
        className="flex items-center gap-3 bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 text-white font-semibold px-5 py-3 rounded-full shadow-lg relative overflow-hidden"
        whileHover={{
          scale: 1.1,
          boxShadow:
            '0px 0px 20px rgba(59,130,246,0.7), 0px 0px 30px rgba(37,99,235,0.7)',
        }}
        whileTap={{ scale: 0.95 }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
      >
        <motion.div
          className="absolute inset-0 rounded-full opacity-30 z-0"
          style={{
            background: 'linear-gradient(90deg, #3b82f6, #2563eb, #1d4ed8)',
          }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.7, 0.3, 0.7] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <FaTelegramPlane className="relative z-10 text-xl" />
        <span className="relative z-10">Join Telegram</span>
      </motion.button>
    </div>
  );
};

export default SupportButtons;
