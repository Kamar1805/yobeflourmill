import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const TeamMemberCard = ({ member, isVisible }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.5 }}
    className="bg-white rounded-2xl overflow-hidden shadow-lg card-hover flex flex-col h-full"
  >
    <div className="aspect-square w-full bg-gray-100">
      {member.image ? (
        <img src={member.image} className="w-full h-full object-cover object-top" alt={member.name} />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gray-200">
          <User className="w-16 h-16 text-gray-400" />
        </div>
      )}
    </div>
    <div className="p-4 flex flex-col flex-grow">
      <h3 className="font-bold text-[var(--yobe-green)] text-lg leading-tight">{member.name}</h3>
      <p className="text-[var(--yobe-light-green)] font-semibold text-sm mt-1 mb-2">{member.position}</p>
      {member.details && (
        <div className="text-gray-500 text-xs mt-auto whitespace-pre-line">
          {member.details}
        </div>
      )}
    </div>
  </motion.div>
);

const Board = ({ boardMembers }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % boardMembers.length);
  }, [boardMembers.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + boardMembers.length) % boardMembers.length);
  }, [boardMembers.length]);

  return (
    <section id="board" className="py-16 md:py-20 section-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient mb-4 md:mb-6">Yobe Flour & Feed Mill Board of Directors</h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Distinguished leaders providing strategic guidance and governance excellence
          </p>
        </motion.div>

        <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {boardMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <TeamMemberCard member={member} isVisible={true} />
            </motion.div>
          ))}
        </div>

        <div className="md:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.3 }}
            >
              <TeamMemberCard member={boardMembers[currentIndex]} isVisible={true}/>
            </motion.div>
          </AnimatePresence>
          <div className="flex justify-center items-center mt-6 space-x-4">
            <Button onClick={handlePrev} size="icon" variant="outline" className="rounded-full bg-[var(--yobe-green)] text-white hover:bg-[var(--yobe-dark-green)] hover:text-white">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <span className="text-sm text-gray-600 font-medium">
              {currentIndex + 1} / {boardMembers.length}
            </span>
            <Button onClick={handleNext} size="icon" variant="outline" className="rounded-full bg-[var(--yobe-green)] text-white hover:bg-[var(--yobe-dark-green)] hover:text-white">
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Board;