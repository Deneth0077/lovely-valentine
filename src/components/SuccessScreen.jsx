import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart } from 'lucide-react';

const SuccessScreen = () => {
    useEffect(() => {
        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const random = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);
    }, []);

    return (
        <motion.div
            className="flex flex-col items-center justify-center min-h-screen text-center bg-transparent w-full cursor-none"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
        >
            <h1 className="text-7xl md:text-9xl font-romantic text-rose-600 drop-shadow-white mb-8 z-10 px-4 leading-tight">
                Yayyy! I love you forever! 🥰❤️
            </h1>

            <motion.div
                animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="z-10"
            >
                <Heart size={200} fill="#e11d48" className="text-rose-600 drop-shadow-2xl" />
            </motion.div>

            <motion.p
                className="text-3xl md:text-5xl font-romantic text-rose-700 mt-8 drop-shadow-md z-10 font-bold"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 1 }}
            >
                My lovely baby A & D, I love you forever my Menikaaa! ❤️
            </motion.p>

            {/* Background Hearts Rain */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden h-full w-full">
                {[...Array(50)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-pink-500/40"
                        initial={{ y: -100, x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000) }}
                        animate={{ y: typeof window !== 'undefined' ? window.innerHeight + 100 : 1000 }}
                        transition={{
                            duration: 2 + Math.random() * 5,
                            repeat: Infinity,
                            delay: Math.random() * 5,
                            ease: "linear"
                        }}
                    >
                        <Heart size={20 + Math.random() * 40} fill="currentColor" />
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default SuccessScreen;
