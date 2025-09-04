import React from "react";
import { Button } from "@/components/ui/button";

export const ContactSection = (): JSX.Element => {
  return (
    <section className="w-full relative">
      {/* Background Image */}
      <div 
        className="absolute inset-0 w-full h-[870px] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/figmaAssets/s02-img01.svg')"
        }}
      />
      
      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[870px] px-8 py-20 text-center bg-black/50">
        <h2 className="font-headline-text font-[number:var(--headline-text-font-weight)] text-off-white text-[length:var(--headline-text-font-size)] tracking-[var(--headline-text-letter-spacing)] leading-[var(--headline-text-line-height)] [font-style:var(--headline-text-font-style)] mb-16 max-w-4xl">
          You can get involved?
        </h2>

        <Button
          className="w-[230px] h-[75px] bg-white hover:bg-gray-100 text-black font-copy-text-02 font-[number:var(--copy-text-02-font-weight)] text-[length:var(--copy-text-02-font-size)] tracking-[var(--copy-text-02-letter-spacing)] leading-[var(--copy-text-02-line-height)] [font-style:var(--copy-text-02-font-style)] rounded-none transition-colors"
          size="lg"
        >
          See how
        </Button>
      </div>
    </section>
  );
};
