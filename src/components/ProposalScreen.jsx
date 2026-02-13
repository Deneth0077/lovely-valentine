import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ProposalScreen = ({ onYes }) => {
    const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });

    const moveNoButton = () => {
        const x = Math.random() * 200 - 100;
        const y = Math.random() * 200 - 100;
        setNoButtonPos({ x, y });
    };

    return (
        <motion.div
            className="flex flex-col items-center justify-center p-4 min-h-screen text-center w-full"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 10, opacity: 0 }}
            transition={{ duration: 0.8 }}
        >
            <h2 className="text-6xl md:text-9xl font-romantic text-rose-600 mb-12 drop-shadow-lg leading-tight">
                Will you be mine forever? 💍
            </h2>

            <div className="flex flex-col md:flex-row gap-8 items-center justify-center relative w-full h-40">
                <motion.button
                    onClick={onYes}
                    className="px-10 py-5 bg-gradient-to-r from-green-400 to-green-600 text-white text-3xl font-bold rounded-full shadow-2xl hover:shadow-green-300/50 transition-all z-10"
                    whileHover={{ scale: 1.2, rotate: -5 }}
                    whileTap={{ scale: 0.9 }}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    YES 😍
                </motion.button>

                <motion.button
                    className="px-8 py-4 bg-gray-400 text-white text-2xl font-bold rounded-full shadow-lg absolute md:relative pointer-events-auto"
                    animate={{ x: noButtonPos.x, y: noButtonPos.y }}
                    onMouseEnter={moveNoButton}
                    onClick={moveNoButton} // For mobile touch
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                    NO 🙈
                </motion.button>
            </div>
        </motion.div>
    );
};

export default ProposalScreen;
