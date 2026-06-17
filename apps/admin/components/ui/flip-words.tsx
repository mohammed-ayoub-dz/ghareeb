"use client";
import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

export const FlipWords = ({
  words,
  duration = 3000,
  className,
  dir = "rtl", 
  splitLetters, 
}: {
  words: string[];
  duration?: number;
  className?: string;
  dir?: "ltr" | "rtl";
  splitLetters?: boolean;
}) => {
  const [currentWord, setCurrentWord] = useState(words[0]);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const shouldSplitLetters = splitLetters !== undefined ? splitLetters : dir === "ltr";
  const startAnimation = useCallback(() => {
    const word = words[words.indexOf(currentWord) + 1] || words[0];
    setCurrentWord(word);
    setIsAnimating(true);
  }, [currentWord, words]);

  useEffect(() => {
    if (!isAnimating)
      setTimeout(() => {
        startAnimation();
      }, duration);
  }, [isAnimating, duration, startAnimation]);

  const exitX = dir === "rtl" ? -40 : 40;

  const renderWord = (word: string) => {
    if (!shouldSplitLetters) {
      return (
        <motion.span
          initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.4,
            ease: "easeOut",
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
      );
    }

    return word.split(" ").map((wordPart, wordIndex) => (
      <motion.span
        key={wordPart + wordIndex}
        initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{
          delay: wordIndex * 0.3,
          duration: 0.3,
        }}
        className="inline-block whitespace-nowrap"
      >
        {wordPart.split("").map((letter, letterIndex) => (
          <motion.span
            key={wordPart + letterIndex}
            initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              delay: wordIndex * 0.3 + letterIndex * 0.05,
              duration: 0.2,
            }}
            className="inline-block"
          >
            {letter}
          </motion.span>
        ))}
        <span className="inline-block">&nbsp;</span>
      </motion.span>
    ));
  };

  return (
    <AnimatePresence
      onExitComplete={() => {
        setIsAnimating(false);
      }}
    >
      <motion.div
        dir={dir}
        initial={{
          opacity: 0,
          y: 10,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 10,
        }}
        exit={{
          opacity: 0,
          y: -40,
          x: exitX,
          filter: "blur(8px)",
          scale: 2,
          position: "absolute",
        }}
        className={cn(
          "z-10 inline-block relative px-2",
          dir === "rtl" ? "text-right" : "text-left",
          "text-neutral-900 dark:text-neutral-100",
          className
        )}
        key={currentWord}
      >
        {renderWord(currentWord)}
      </motion.div>
    </AnimatePresence>
  );
};