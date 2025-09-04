import React from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

export const ImpactSection = (): JSX.Element => {
  return (
    <section className="w-full h-[870px] relative">
      <ScrollArea className="w-full h-full">
        <div className="flex w-[4197px] h-[870px]">
          <div className="w-[1220px] h-[800px] mt-[35px] flex-shrink-0">
            <img className="w-full h-full object-cover" alt="Vid" src="/figmaAssets/hero-video.svg" />
          </div>

          <div className="w-[2886px] h-[870px] bg-off-white flex-shrink-0 relative">
            <div className="absolute w-[862px] h-[580px] top-0 left-[357px]">
              <img className="w-full h-full object-cover" alt="Img" src="/figmaAssets/s02-img01.svg" />
            </div>

            <div className="absolute w-[335px] top-[63px] left-[1577px]">
              <h2 className="font-headline-text font-[number:var(--headline-text-font-weight)] text-[#000000] text-[length:var(--headline-text-font-size)] tracking-[var(--headline-text-letter-spacing)] leading-[var(--headline-text-line-height)] [font-style:var(--headline-text-font-style)]">
                From the Ground Up.
              </h2>
            </div>

            <div className="absolute w-[445px] top-[419px] left-[1577px]">
              <p className="font-copy-text-03 font-[number:var(--copy-text-03-font-weight)] text-[#000000] text-[length:var(--copy-text-03-font-size)] tracking-[var(--copy-text-03-letter-spacing)] leading-[var(--copy-text-03-line-height)] [font-style:var(--copy-text-03-font-style)]">
                Our community engagement approach is rooted in deep,
                on-the-ground understanding — based on the real context, needs,
                and aspirations of the people we serve. We take a holistic view
                that creates meaningful impact across multiple areas of daily
                life.
              </p>
            </div>

            <img
              className="absolute w-36 h-[18px] top-[656px] left-[1577px]"
              alt="Holanathi"
              src="/figmaAssets/holanathi-01.svg"
            />

            <img
              className="absolute w-[438px] h-[500px] top-[78px] left-[2228px]"
              alt="Ill"
              src="/figmaAssets/sec04-ill11.svg"
            />

            <div className="absolute w-[230px] h-[75px] top-[626px] left-[2443px]">
              <Button
                variant="outline"
                className="relative w-[220px] h-[65px] top-[5px] left-[5px] bg-[100%_100%] h-auto"
              >
                <span className="font-copy-text-02 font-[number:var(--copy-text-02-font-weight)] text-[#000000] text-[length:var(--copy-text-02-font-size)] tracking-[var(--copy-text-02-letter-spacing)] leading-[var(--copy-text-02-line-height)] [font-style:var(--copy-text-02-font-style)]">
                  Learn more
                </span>
              </Button>
            </div>
          </div>
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </section>
  );
};
