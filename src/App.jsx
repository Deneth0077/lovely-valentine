import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Volume2, VolumeX } from 'lucide-react';
import FirstScreen from './components/FirstScreen';
import SecondScreen from './components/SecondScreen';
import PhotoGalleryScreen from './components/PhotoGalleryScreen';
import ProposalScreen from './components/ProposalScreen';
import SuccessScreen from './components/SuccessScreen';

// Romantic instrumental music URL
const MUSIC_URL = "https://cdn.pixabay.com/audio/2024/01/15/audio_2e2566db65.mp3";

export default function App() {
  const [screen, setScreen] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.4; // Set gentle volume
    }
  }, []);

  const handleStart = () => {
    setScreen(1);
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsMusicPlaying(true);
      }).catch(err => console.log("Audio play failed:", err));
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-pink-100 via-purple-100 to-rose-200 overflow-hidden font-body text-gray-800 relative select-none">

      {/* Background Audio */}
      <audio ref={audioRef} loop src={MUSIC_URL} />

      {/* Music Control Button */}
      {screen > 0 && (
        <motion.button
          className="fixed top-4 right-4 z-50 bg-white/50 backdrop-blur-md p-3 rounded-full text-rose-600 shadow-lg border border-white/40 hover:bg-white/80 transition-all"
          onClick={toggleMusic}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isMusicPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
        </motion.button>
      )}

      <AnimatePresence mode='wait'>
        {screen === 0 && (
          <FirstScreen key="screen1" onOpen={handleStart} />
        )}
        {screen === 1 && (
          <SecondScreen key="screen2" onNext={() => setScreen(2)} />
        )}
        {screen === 2 && (
          <PhotoGalleryScreen key="screen2.5" onNext={() => setScreen(3)} />
        )}
        {screen === 3 && (
          <ProposalScreen key="screen3" onYes={() => setScreen(4)} />
        )}
        {screen === 4 && (
          <SuccessScreen key="screen4" />
        )}
      </AnimatePresence>
    </div>
  );
}
