import { PlayIcon } from "lucide-react";
import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

const contentBlocks = [
  {
    type: "intro",
    headline: "Meet Unathi",
    description:
      "A child who makes you smile without even trying. He loves running around barefoot, drawing with broken crayons, and asking many many questions.",
    videoSrc: "",
    position: "left-[145px] top-[145px]",
    width: "w-[517px]",
  },
  {
    type: "story-text",
    text: "Unathi comes from a place where things aren't always easy. There are days when food runs low and grown-ups have to make tough choices. But what's interesting is Unathi isn't defined by that. What stands out about him isn't what he lacks—it's everything he is.",
    position: "left-[3168px] top-36",
    width: "w-[446px]",
  },
  {
    type: "story-text",
    text: "Kind. Joyful. Full of life. He laughs loudly, shares easily, and carries a calm, peaceful energy that confuses you because he is so young. And the beautiful part? Unathi isn't a unicorn. There are children like him—children who come from tough situations but pitch up every day with wide eyes and open hearts.",
    position: "left-[4448px] top-[461px]",
    width: "w-[377px]",
  },
  {
    type: "quote",
    quote:
      "The OneChild campaign is really about them. About Unathi, and every child who still manages to shine, even when things are tough.",
    author: "— Holanathi",
    position: "left-[7996px] top-[283px]",
    width: "w-[519px]",
  },
  {
    type: "final-text",
    text: "Kids like Unathi remind us that there's still so much to be grateful for. They show us that taking care of our own situation is just part of the journey—a full story is written when we also turn our hearts and minds toward others.",
    position: "left-[9005px] top-[571px]",
    width: "w-[713px]",
  },
];

const images = [
  {
    src: "/figmaAssets/hero-video.svg",
    alt: "S vid",
    className: "w-[1150px] h-[580px] top-[145px] left-[1579px]",
    hasPlayButton: true,
  },
  {
    src: "/figmaAssets/holanathi-01.svg",
    alt: "S img",
    className: "w-[576px] h-[290px] top-36 left-[3744px]",
  },
  {
    src: "/figmaAssets/holanathi-02.svg",
    alt: "S img",
    className: "w-[576px] h-[290px] top-[434px] left-[3168px]",
  },
  {
    src: "/figmaAssets/sec04-ill07.svg",
    alt: "S img",
    className: "w-[429px] h-[580px] top-[145px] left-[5180px]",
  },
  {
    src: "/figmaAssets/sec04-ill08.svg",
    alt: "S img",
    className: "w-[429px] h-[580px] top-[145px] left-[5760px]",
  },
  {
    src: "/figmaAssets/sec04-ill09.svg",
    alt: "S img",
    className: "w-[429px] h-[580px] top-[145px] left-[6340px]",
  },
  {
    src: "/figmaAssets/vector-4.svg",
    alt: "S img",
    className: "w-[1440px] h-[507px] top-0 left-[8640px]",
  },
];

const captions = [
  {
    text: "Unforgettable — a face full of hope and joy.",
    position: "top-[467px] left-[3972px]",
  },
  {
    text: "A life lived in pure joy and authenticity.",
    position: "top-[741px] left-[7589px]",
  },
];

export const CommunitySection = (): JSX.Element => {
  return (
    <section className="w-full h-[870px] relative">
      <ScrollArea className="h-[870px] w-full">
        <div className="relative w-[10098px] h-[870px]">
          <div className="w-[10080px] h-[870px] bg-off-white relative">
            {contentBlocks.map((block, index) => (
              <Card
                key={`content-${index}`}
                className={`absolute ${block.position} ${block.width} bg-transparent border-0 shadow-none`}
              >
                <CardContent className="p-0">
                  {block.type === "intro" && (
                    <div className="space-y-8">
                      <h2 className="font-headline-text font-[number:var(--headline-text-font-weight)] text-[#000000] text-[length:var(--headline-text-font-size)] tracking-[var(--headline-text-letter-spacing)] leading-[var(--headline-text-line-height)] whitespace-nowrap [font-style:var(--headline-text-font-style)]">
                        {block.headline}
                      </h2>
                      <p className="font-image-text-01 font-[number:var(--image-text-01-font-weight)] text-[#000000] text-[length:var(--image-text-01-font-size)] tracking-[var(--image-text-01-letter-spacing)] leading-[var(--image-text-01-line-height)] [font-style:var(--image-text-01-font-style)]">
                        {block.description}
                      </p>
                    </div>
                  )}

                  {block.type === "story-text" && (
                    <p className="font-copy-text-03 font-[number:var(--copy-text-03-font-weight)] text-[#000000] text-[length:var(--copy-text-03-font-size)] tracking-[var(--copy-text-03-letter-spacing)] leading-[var(--copy-text-03-line-height)] [font-style:var(--copy-text-03-font-style)]">
                      {block.text}
                    </p>
                  )}

                  {block.type === "quote" && (
                    <div className="space-y-4">
                      <blockquote className="font-quote-text font-[number:var(--quote-text-font-weight)] text-[#000000] text-[length:var(--quote-text-font-size)] leading-[var(--quote-text-line-height)] tracking-[var(--quote-text-letter-spacing)] [font-style:var(--quote-text-font-style)]">
                        "{block.quote}"
                      </blockquote>
                      <cite className="font-image-caption font-[number:var(--image-caption-font-weight)] [font-style:var(--image-caption-font-style)] text-[#000000] text-[length:var(--image-caption-font-size)] tracking-[var(--image-caption-letter-spacing)] leading-[var(--image-caption-line-height)] whitespace-nowrap">
                        {block.author}
                      </cite>
                    </div>
                  )}

                  {block.type === "final-text" && (
                    <p className="font-copy-text-03 font-[number:var(--copy-text-03-font-weight)] text-[#000000] text-[length:var(--copy-text-03-font-size)] tracking-[var(--copy-text-03-letter-spacing)] leading-[var(--copy-text-03-line-height)] [font-style:var(--copy-text-03-font-style)]">
                      {block.text}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}

            {images.map((image, index) => (
              <div
                key={`image-${index}`}
                className={`absolute ${image.className}`}
              >
                <img
                  className="w-full h-full object-cover"
                  alt={image.alt}
                  src={image.src}
                />
                {image.hasPlayButton && (
                  <Button
                    className="absolute w-[107px] h-[107px] top-[174px] left-[-269px] bg-[#d9d9d9] rounded-[53.36px] flex items-center justify-center hover:bg-[#c9c9c9] h-auto"
                    variant="ghost"
                  >
                    <PlayIcon className="w-[39px] h-[39px] text-black fill-black" />
                  </Button>
                )}
              </div>
            ))}

            <div className="absolute w-[1123px] h-[580px] top-[145px] left-[6769px]">
              <img
                className="absolute w-[420px] h-[580px] top-0 left-[703px]"
                alt="S vid"
                src="/figmaAssets/hero-video.svg"
              />
              <img
                className="absolute w-[706px] h-[580px] top-0 left-0"
                alt="S img"
                src="/figmaAssets/vector.svg"
              />
            </div>

            {captions.map((caption, index) => (
              <p
                key={`caption-${index}`}
                className={`absolute ${caption.position} font-image-caption font-[number:var(--image-caption-font-weight)] [font-style:var(--image-caption-font-style)] text-[#000000] text-[length:var(--image-caption-font-size)] tracking-[var(--image-caption-letter-spacing)] leading-[var(--image-caption-line-height)] whitespace-nowrap`}
              >
                {caption.text}
              </p>
            ))}
          </div>
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </section>
  );
};
