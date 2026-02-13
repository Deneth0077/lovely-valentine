import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

const SecondScreen = ({ onNext }) => {
    return (
        <motion.div
            className="flex flex-col items-center justify-center p-6 min-h-screen text-center relative overflow-hidden w-full h-full"
            initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={{ opacity: 0, x: -100, rotateY: -90 }}
            transition={{ duration: 1 }}
        >
            {/* Rotating 3D Heart */}
            <motion.div
                className="mb-8 text-red-500 drop-shadow-2xl z-20"
                animate={{ rotateY: 360 }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            >
                <Heart size={120} fill="currentColor" />
            </motion.div>

            {/* Sparkles */}
            <div className="absolute inset-0 pointer-events-none w-full h-full">
                {[...Array(15)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-yellow-400"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0], x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 500), y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 500) }}
                        transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }}
                    >
                        <Sparkles size={20 + Math.random() * 20} />
                    </motion.div>
                ))}
            </div>

            <motion.div
                className="max-w-3xl bg-white/40 backdrop-blur-md p-8 rounded-2xl border border-pink-200/50 shadow-xl z-10"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
            >
                <h2 className="text-6xl md:text-8xl font-romantic text-rose-600 mb-6 drop-shadow-md">
                    Happy Valentine’s Day ❤️
                </h2>
                <p className="text-xl md:text-2xl text-gray-800 leading-relaxed font-medium mb-6 font-body">
                    My dearest, you are the most precious person in my life. Every smile of yours lights up my world, and every moment with you is a beautiful adventure. I cherish you more than words can say.
                </p>
                <p className="mt-4 text-lg text-rose-700 italic font-body">
                    (There is one more question I need to ask you...)
                </p>
            </motion.div>

            <motion.button
                onClick={onNext}
                className="mt-12 px-10 py-4 bg-white text-rose-600 text-xl font-bold rounded-full shadow-md hover:bg-rose-50 transition-colors border-2 border-rose-200 z-20"
                whileHover={{ scale: 1.1, boxShadow: "0px 0px 15px rgba(244, 63, 94, 0.4)" }}
                whileTap={{ scale: 0.95 }}
            >
                Next ➡️
            </motion.button>
        </motion.div>
    );
};

export default SecondScreen;
