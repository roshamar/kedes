"use client";

import React, { useRef } from "react";
import { useScroll, useTransform, motion, MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

// ─────────────────────────────────────────────────────────────────────────────
// Types & Interfaces
// ─────────────────────────────────────────────────────────────────────────────

interface ContainerScrollProps {
  /** Title content rendered above the card. Can be a string or JSX. */
  titleComponent: React.ReactNode;
  /** The content rendered inside the animated card (e.g. an image or dashboard). */
  children: React.ReactNode;
  /** Optional additional className for the outermost container. */
  className?: string;
}

interface HeaderProps {
  /** Framer Motion MotionValue controlling the vertical translation of the header. */
  translate: MotionValue<number>;
  /** Title content to render. */
  titleComponent: React.ReactNode;
}

interface CardProps {
  /** MotionValue controlling the X-axis rotation (tilt) of the card. */
  rotate: MotionValue<number>;
  /** MotionValue controlling the uniform scale of the card. */
  scale: MotionValue<number>;
  /** The content rendered inside the card. */
  children: React.ReactNode;
}

// ─────────────────────────────────────────────────────────────────────────────
// ContainerScroll — main exported component
// ─────────────────────────────────────────────────────────────────────────────

export const ContainerScroll: React.FC<ContainerScrollProps> = ({
  titleComponent,
  children,
  className,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // `scrollYProgress` is a MotionValue between 0 → 1 that tracks how far
  // the `containerRef` element has been scrolled through the viewport.
  const { scrollYProgress } = useScroll({
    target: containerRef,
  });

  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  // On mobile the card starts smaller (0.7) and scales up to 0.9.
  // On desktop it starts slightly zoomed in (1.05) and settles to 1.
  const scaleDimensions = (): [number, number] => {
    return isMobile ? [0.7, 0.9] : [1.05, 1];
  };

  // ── useTransform mappings ────────────────────────────────────────────────
  // `useTransform` maps one MotionValue range to another.
  //
  // rotate:    scrollYProgress 0 → 1  ⇒  rotateX 20° → 0°
  //            The card starts tilted (perspective view) and flattens to face
  //            the user as they scroll.
  //
  // scale:     scrollYProgress 0 → 1  ⇒  scale factor based on device width.
  //            Creates a subtle zoom effect as the section enters view.
  //
  // translate: scrollYProgress 0 → 1  ⇒  translateY 0px → −100px
  //            The header text slides upward as the user scrolls, adding depth.
  // ──────────────────────────────────────────────────────────────────────────

  const rotate = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], scaleDimensions());
  const translate = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <div
      className={cn(
        "h-[60rem] md:h-[80rem] flex items-center justify-center relative p-2 md:p-20",
        className
      )}
      ref={containerRef}
    >
      <div
        className="py-10 md:py-40 w-full relative"
        style={{
          // Setting perspective on the parent gives the child's rotateX
          // a believable 3-D depth effect.
          perspective: "1000px",
        }}
      >
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} scale={scale}>
          {children}
        </Card>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Header — animates the title text upward on scroll
// ─────────────────────────────────────────────────────────────────────────────

export const Header: React.FC<HeaderProps> = ({ translate, titleComponent }) => {
  return (
    <motion.div
      style={{
        translateY: translate,
      }}
      className="max-w-5xl mx-auto text-center"
    >
      {titleComponent}
    </motion.div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Card — the 3-D tilting card that holds the main content
// ─────────────────────────────────────────────────────────────────────────────

export const Card: React.FC<CardProps> = ({ rotate, scale, children }) => {
  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
        boxShadow:
          "0 0 #0000004d, 0 9px 20px #0000004a, 0 37px 37px #00000042, 0 84px 50px #00000026, 0 149px 60px #0000000a, 0 233px 65px #00000003",
      }}
      className={cn(
        "max-w-5xl -mt-12 mx-auto h-[30rem] md:h-[40rem] w-full",
        "border-4 border-[#6C6C6C] p-2 md:p-6",
        "bg-[#222222] rounded-[30px] shadow-2xl"
      )}
    >
      <div
        className={cn(
          "h-full w-full overflow-hidden rounded-2xl",
          "bg-gray-100 dark:bg-zinc-900",
          "md:rounded-2xl md:p-4"
        )}
      >
        {children}
      </div>
    </motion.div>
  );
};
