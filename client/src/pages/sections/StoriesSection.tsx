import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

export const StoriesSection = (): JSX.Element => {
  const storyPanels = [
    {
      type: "title",
      content: (
        <div className="w-[352px] top-[162px] left-[162px] font-headline-text font-[number:var(--headline-text-font-weight)] text-[#000000] text-[length:var(--headline-text-font-size)] tracking-[var(--headline-text-letter-spacing)] leading-[var(--headline-text-line-height)] [font-style:var(--headline-text-font-style)] absolute">
          Unathi&apos;s &amp; <br />
          So Many Other&apos;s Stories
        </div>
      ),
    },
    {
      type: "main",
      content: (
        <div className="w-[1991px] h-[726px] relative bg-[url(/figmaAssets/s02-img01.svg)] bg-[100%_100%]">
          <div className="w-[907px] top-[481px] left-[848px] font-image-text-02 font-[number:var(--image-text-02-font-weight)] text-off-white text-[length:var(--image-text-02-font-size)] text-center leading-[var(--image-text-02-line-height)] absolute tracking-[var(--image-text-02-letter-spacing)] [font-style:var(--image-text-02-font-style)]">
            The One Child movement is rooted in a simple but powerful belief:
            that changing the life of one child can echo far beyond what we see.
            Unathi is one of those children—his life touched by the care,
            commitment, and generosity of people who chose to make a difference.
            His story mirrors countless others: real stories, filled with
            colour, resilience, and quiet courage.
          </div>
          <div className="absolute w-[506px] top-[294px] left-[1049px] [font-family:'Roboto_Serif',Helvetica] font-light text-off-white text-[80px] text-center tracking-[0.10px] leading-[80px]">
            Hope Begins with One
          </div>
          <img
            className="absolute w-[400px] h-[200px] top-10 left-[1102px]"
            alt="Onechild logo"
            src="/figmaAssets/onechild-logo.svg"
          />
        </div>
      ),
    },
    {
      type: "video",
      content: (
        <div className="w-[1024px] h-[473px] top-[146px] relative">
          <div className="w-[833px] h-[436px] top-0 left-0 bg-[100%_100%] absolute">
            <img
              className="absolute w-20 h-[60px] top-[187px] left-[376px]"
              alt="Youtube"
            />
          </div>
          <div className="absolute top-[453px] left-[669px] font-image-caption font-[number:var(--image-caption-font-weight)] [font-style:var(--image-caption-font-style)] text-[#000000] text-[length:var(--image-caption-font-size)] tracking-[var(--image-caption-letter-spacing)] leading-[var(--image-caption-line-height)] whitespace-nowrap">
            When one child becomes the voice of many.
          </div>
        </div>
      ),
    },
    {
      type: "image",
      content: <img className="w-[974px] h-[726px]" alt="S img" src="/figmaAssets/s02-img01.svg" />,
    },
    {
      type: "quote",
      content: (
        <div className="w-[1428px] h-[580px] top-36 relative">
          <div className="absolute w-[603px] top-[137px] left-[821px] font-quote-text font-[number:var(--quote-text-font-weight)] text-[#000000] text-[length:var(--quote-text-font-size)] tracking-[var(--quote-text-letter-spacing)] leading-[var(--quote-text-line-height)] [font-style:var(--quote-text-font-style)]">
            &quot;I am only one, but still I am one. I cannot do everything, but
            still I can do something; and because I cannot do everything, I will
            not refuse to do something that I can do.&quot;
          </div>
          <div className="absolute top-[419px] left-[821px] font-image-caption font-[number:var(--image-caption-font-weight)] [font-style:var(--image-caption-font-style)] text-[#000000] text-[length:var(--image-caption-font-size)] tracking-[var(--image-caption-letter-spacing)] leading-[var(--image-caption-line-height)] whitespace-nowrap">
            — Helen Keller
          </div>
          <img
            className="absolute w-[415px] h-[580px] top-0 left-0"
            alt="Clip path group"
            src="/figmaAssets/holanathi-02.svg"
          />
        </div>
      ),
    },
  ];

  return (
    <section className="w-full relative">
      <ScrollArea className="w-full">
        <div className="flex items-start gap-0">
          <Card className="min-w-[893px] h-[870px] bg-off-white relative">
            <CardContent className="p-0 h-full relative">
              {storyPanels[0].content}
            </CardContent>
          </Card>

          <Card className="min-w-[1991px] h-[870px] bg-off-white relative">
            <CardContent className="p-0 h-full relative">
              <div className="absolute w-[1991px] h-[726px] top-0 left-0">
                {storyPanels[1].content}
              </div>
            </CardContent>
          </Card>

          <Card className="min-w-[1930px] h-[870px] bg-off-white relative">
            <CardContent className="p-0 h-full relative">
              <img
                className="absolute w-[974px] h-[726px] top-0 left-[956px]"
                alt="S img"
                src="/figmaAssets/sec04-ill07.svg"
              />
              <div className="absolute w-[1024px] h-[473px] top-[146px] left-0">
                {storyPanels[2].content}
              </div>
            </CardContent>
          </Card>

          <Card className="min-w-[1399px] h-[870px] bg-off-white relative">
            <CardContent className="p-0 h-full relative">
              <img
                className="absolute w-[1399px] h-[766px] top-0 left-0"
                alt="S img"
                src="/figmaAssets/vector-4.svg"
              />
            </CardContent>
          </Card>

          <Card className="min-w-[1428px] h-[870px] bg-off-white relative">
            <CardContent className="p-0 h-full relative">
              {storyPanels[4].content}
            </CardContent>
          </Card>
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </section>
  );
};
