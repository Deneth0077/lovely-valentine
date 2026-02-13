import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Heart } from 'lucide-react';

const images = [
    {
        url: "/img/1.jpeg",
        caption: "Every moment with you is magic ✨"
    },
    {
        url: "/img/2.jpeg",
        caption: "Your smile lights up my world ☀️"
    },
    {
        url: "/img/3.jpeg",
        caption: "In your arms is where I belong 🏠"
    },
    {
        url: "/img/4.jpeg",
        caption: "Forever isn't long enough ⏳❤️"
    },
    {
        url: "/img/5.jpeg",
        caption: "My love for you grows every day 🌹"
    },
    {
        url: "/img/6.jpeg",
        caption: "You are my greatest adventure 🚀"
    },
    {
        url: "/img/7.jpeg",
        caption: "My heart beats only for you 💓"
    },
    {
        url: "/img/8.jpeg",
        caption: "Together is my favorite place to be 💑"
    }
];

const PhotoGalleryScreen = ({ onNext }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Auto-play effect
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 4000); // Change photo every 4 seconds

        return () => clearInterval(timer);
    }, []);

    return (
        <motion.div
            className="flex flex-col items-center justify-center p-4 min-h-screen w-full relative overflow-hidden bg-pink-50/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.8 }}
        >
            <h2 className="text-4xl md:text-6xl font-romantic text-rose-600 mb-12 drop-shadow-md text-center z-20">
                Our Beautiful Memories 📸
            </h2>

            <div className="relative w-full max-w-lg aspect-[3/4] md:aspect-[4/3] flex items-center justify-center z-20">
                <AnimatePresence mode='popLayout'>
                    <motion.div
                        key={currentIndex}
                        className="absolute p-4 bg-white shadow-2xl rounded-xl"
                        initial={{ opacity: 0, scale: 0.8, rotate: Math.random() * 10 - 5 }}
                        animate={{ opacity: 1, scale: 1, rotate: Math.random() * 6 - 3 }}
                        exit={{ opacity: 0, scale: 1.1, rotate: Math.random() * 10 - 5 }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        style={{
                            transformOrigin: "center center",
                            boxShadow: "0 20px 50px rgba(0,0,0,0.15)"
                        }}
                    >
                        <div className="bg-gray-100 p-2 rounded-lg overflow-hidden relative">
                            <motion.img
                                src={images[currentIndex].url}
                                alt="Memory"
                                className="w-full h-64 md:h-80 object-cover rounded-md"
                                initial={{ scale: 1.1 }}
                                animate={{ scale: 1 }}
                                transition={{ duration: 5 }}
                            />
                            {/* Shine effect overlay */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/30 to-white/0 pointer-events-none"
                                initial={{ x: '-100%' }}
                                animate={{ x: '100%' }}
                                transition={{ duration: 2.5, ease: "easeInOut" }}
                            />
                        </div>
                        <motion.p
                            className="text-center font-handwriting text-xl mt-4 text-gray-700 font-medium font-body italic"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            {images[currentIndex].caption}
                        </motion.p>
                    </motion.div>
                </AnimatePresence>
            </div>

            <motion.button
                onClick={onNext}
                className="mt-16 px-10 py-4 bg-white/90 backdrop-blur-md text-rose-500 text-lg font-bold rounded-full shadow-xl border border-rose-200 transition-all flex items-center gap-2 z-20 hover:bg-rose-50"
                whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(244, 63, 94, 0.3)" }}
                whileTap={{ scale: 0.95 }}
            >
                I love these... but there's more <ChevronRight size={20} />
            </motion.button>

            {/* Floating Background Photos (All Images) */}
            <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
                {images.map((img, i) => (
                    <motion.div
                        key={i}
                        className="absolute opacity-10 grayscale hover:grayscale-0 transition-all duration-500 pointer-events-auto"
                        initial={{
                            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                            y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
                            scale: Math.random() * 0.4 + 0.2,
                            rotate: Math.random() * 60 - 30
                        }}
                        animate={{
                            y: [null, Math.random() * 100 - 50],
                            x: [null, Math.random() * 100 - 50],
                            rotate: [null, Math.random() * 20 - 10]
                        }}
                        transition={{
                            duration: 15 + Math.random() * 10,
                            repeat: Infinity,
                            repeatType: "reverse",
                            ease: "easeInOut"
                        }}
                    >
                        <img src={img.url} alt="bg memory" className="w-48 h-48 object-cover rounded-lg shadow-sm border border-white/20" />
                    </motion.div>
                ))}
            </div>

            {/* Floating Background Particles */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-rose-300/30"
                        initial={{
                            y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
                            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                            scale: 0.5
                        }}
                        animate={{
                            y: [null, Math.random() * -100],
                            rotate: Math.random() * 360
                        }}
                        transition={{
                            duration: 10 + Math.random() * 10,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                    >
                        <Heart size={20 + Math.random() * 30} fill="currentColor" />
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default PhotoGalleryScreen;
