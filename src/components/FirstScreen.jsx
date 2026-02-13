import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const FirstScreen = ({ onOpen }) => {
    return (
        <motion.div
            className="flex flex-col items-center justify-center p-4 min-h-screen text-center cursor-pointer relative z-10 w-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            transition={{ duration: 1.5 }}
        >
            {/* Floating 3D Hearts Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-pink-300/30"
                        initial={{
                            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                            y: (typeof window !== 'undefined' ? window.innerHeight : 1000) + 100,
                            scale: 0.5 + Math.random() * 1,
                            rotate: Math.random() * 360
                        }}
                        animate={{
                            y: -100,
                            rotate: Math.random() * 360 + 360
                        }}
                        transition={{
                            duration: 10 + Math.random() * 20,
                            repeat: Infinity,
                            ease: "linear",
                            delay: Math.random() * 10
                        }}
                    >
                        <Heart size={40 + Math.random() * 60} fill="currentColor" />
                    </motion.div>
                ))}
            </div>

            {/* Glass Card */}
            <motion.div
                className="relative z-10 bg-white/30 backdrop-blur-xl border border-white/40 shadow-2xl rounded-3xl p-10 max-w-lg w-full transform-style-3d perspective-1000 overflow-hidden"
                whileHover={{ scale: 1.02, rotateX: 2, rotateY: 2 }}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
            >
                <h1 className="text-5xl md:text-7xl font-romantic text-rose-600 drop-shadow-lg mb-6 leading-tight">
                    Hey My Beautiful Love <span className="text-red-500 inline-block animate-pulse">💕</span>
                </h1>
                <p className="text-xl md:text-2xl text-rose-900 font-light mb-8">
                    I made something special just for you...
                </p>

                <motion.button
                    onClick={onOpen}
                    className="px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white text-xl font-bold rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 mx-auto"
                    whileHover={{ scale: 1.1, boxShadow: "0px 0px 20px rgb(244, 63, 94)" }}
                    whileTap={{ scale: 0.95 }}
                    animate={{ boxShadow: ["0px 0px 0px rgba(244, 63, 94, 0)", "0px 0px 20px rgba(244, 63, 94, 0.5)", "0px 0px 0px rgba(244, 63, 94, 0)"] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    Click to Open Your Surprise <span className="ml-2">😌</span>
                </motion.button>
            </motion.div>
        </motion.div>
    );
};

export default FirstScreen;
