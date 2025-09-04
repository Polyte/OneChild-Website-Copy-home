import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

export const VideoSection = (): JSX.Element => {
  const statisticsData = [
    {
      value: "11.4%",
      description: "of deaths",
      left: "left-[1574px]",
    },
    {
      value: "15%",
      description: "of infants",
      left: "left-[2013px]",
    },
    {
      value: "Over 5.6",
      description: "million",
      left: "left-[2450px]",
    },
    {
      value: "55%",
      description: "of children",
      left: "left-[2890px]",
    },
    {
      value: "27-6-2.5",
      description: "% of children",
      left: "left-[3326px]",
    },
  ];

  const impactCards = [
    {
      title: "Healthy moms. Healthy kids. Stronger families.",
      image: "/figmaAssets/sec04-ill07.svg",
      left: "left-[5054px]",
    },
    {
      title: "Improved academic outcomes and physical vitality over time.",
      image: "/figmaAssets/sec04-ill08.svg",
      left: "left-[5634px]",
    },
    {
      title: "Enhanced immunity from targeted nutritional support.",
      image: "/figmaAssets/sec04-ill09.svg",
      left: "left-[6212px]",
    },
    {
      title: "Greater resilience in young people and reduced absenteeism.",
      image: "/figmaAssets/sec04-ill10.svg",
      left: "left-[6794px]",
    },
  ];

  const nutritionCards = [
    {
      title: "Healthy Moms. Thriving Babies.",
      image: "/figmaAssets/sec04-ill01.svg",
      top: "top-0",
      left: "left-[8064px]",
    },
    {
      title: "Early Nutrition = Higher IQ",
      image: "/figmaAssets/sec04-ill11.svg",
      top: "top-0",
      left: "left-[8494px]",
    },
    {
      title: "Thriving Starts With Food",
      image: "/figmaAssets/sec04-ill11.svg",
      top: "top-0",
      left: "left-[8924px]",
    },
    {
      title: "A Stronger Workforce",
      image: "/figmaAssets/sec04-ill11.svg",
      top: "top-[389px]",
      left: "left-[8064px]",
    },
    {
      title: "Earning Potential",
      image: "/figmaAssets/vector.svg",
      top: "top-[389px]",
      left: "left-[8494px]",
    },
    {
      title: "Fuel the Mind Shape the Future",
      image: "/figmaAssets/sec04-ill11.svg",
      top: "top-[389px]",
      left: "left-[8924px]",
    },
  ];

  const lineImages = [
    {
      src: "/figmaAssets/line-1.svg",
      width: "w-[2265px]",
      left: "left-0",
      top: "top-[5px]",
    },
    {
      src: "/figmaAssets/line-2.svg",
      width: "w-[228px]",
      left: "left-[2375px]",
      top: "top-[5px]",
    },
    {
      src: "/figmaAssets/line-3.svg",
      width: "w-[3952px]",
      left: "left-[3050px]",
      top: "top-[5px]",
    },
    {
      src: "/figmaAssets/line-4.svg",
      width: "w-[405px]",
      left: "left-[8338px]",
      top: "top-0",
    },
  ];

  const illustrationImages = [
    {
      src: "/figmaAssets/sec04-ill01.svg",
      width: "w-[527px]",
      height: "h-[509px]",
      top: "top-56",
      left: "left-[702px]",
    },
    {
      src: "/figmaAssets/sec04-ill11.svg",
      width: "w-[385px]",
      height: "h-[367px]",
      top: "top-[410px]",
      left: "left-[7286px]",
    },
  ];

  return (
    <section className="w-full h-[870px] relative">
      <ScrollArea className="h-[870px] w-full">
        <div className="w-[10088px] h-[870px] relative">
          <div className="relative w-[10080px] h-[870px]">
            <div className="absolute w-[9788px] h-[809px] top-6 left-[163px]">
              {/* Connecting Lines */}
              <div className="absolute w-[8743px] h-[5px] top-[469px] left-[1045px]">
                {lineImages.map((line, index) => (
                  <img
                    key={`line-${index}`}
                    className={`absolute ${line.width} h-px ${line.top} ${line.left}`}
                    alt="Line"
                    src={line.src}
                  />
                ))}
              </div>

              {/* Nutrition Investment Cards */}
              {nutritionCards.map((card, index) => (
                <Card
                  key={`nutrition-card-${index}`}
                  className={`absolute w-[420px] h-[420px] ${card.top} ${card.left} bg-off-white`}
                >
                  <CardContent className="p-0 relative w-full h-full">
                    <div className="absolute w-[308px] top-[298px] left-14 font-copy-text-01 font-[number:var(--copy-text-01-font-weight)] text-[#000000] text-[length:var(--copy-text-01-font-size)] text-center tracking-[var(--copy-text-01-letter-spacing)] leading-[var(--copy-text-01-line-height)] [font-style:var(--copy-text-01-font-style)]">
                      {card.title}
                    </div>
                    <div className="absolute w-60 h-60 top-[34px] left-[90px] bg-[url(/figmaAssets/vector.svg)] bg-[100%_100%]">
                      <img
                        className="absolute w-[165px] h-[182px] top-7 left-[37px]"
                        alt="Group"
                        src={card.image}
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Illustration Images */}
              {illustrationImages.map((img, index) => (
                <img
                  key={`illustration-${index}`}
                  className={`absolute ${img.width} ${img.height} ${img.top} ${img.left}`}
                  alt="Sec ill"
                  src={img.src}
                />
              ))}

              <img
                className="absolute w-[403px] h-[193px] top-[366px] left-[3668px]"
                alt="Sec ill"
                src="/figmaAssets/sec04-ill07.svg"
              />

              <img
                className="absolute w-[282px] h-[426px] top-[174px] left-[3239px]"
                alt="Sec ill"
                src="/figmaAssets/sec04-ill08.svg"
              />

              <img
                className="absolute w-[259px] h-[303px] top-[289px] left-[2817px]"
                alt="Sec ill"
                src="/figmaAssets/sec04-ill09.svg"
              />

              <img
                className="absolute w-[265px] h-[267px] top-[333px] left-[2382px]"
                alt="Sec ill"
                src="/figmaAssets/sec04-ill10.svg"
              />

              <img
                className="absolute w-[473px] h-[517px] top-[94px] left-[1916px]"
                alt="Sec ill"
                src="/figmaAssets/sec04-ill11.svg"
              />

              {/* Main Headline */}
              <h1 className="absolute w-[730px] top-[118px] left-0 font-headline-text font-[number:var(--headline-text-font-weight)] text-[#000000] text-[length:var(--headline-text-font-size)] tracking-[var(--headline-text-letter-spacing)] leading-[var(--headline-text-line-height)] [font-style:var(--headline-text-font-style)]">
                OneChild, through Holanathi, delivers real impact across South
                African communities
              </h1>
            </div>

            {/* Holanathi Logo */}
            <img
              className="absolute w-[186px] h-6 top-[452px] left-[9763px]"
              alt="Holanathi"
              src="/figmaAssets/holanathi-02.svg"
            />

            {/* Investment Section Headline */}
            <h2 className="absolute w-[654px] top-[142px] left-[7355px] font-headline-text font-[number:var(--headline-text-font-weight)] text-[#000000] text-[length:var(--headline-text-font-size)] tracking-[var(--headline-text-letter-spacing)] leading-[var(--headline-text-line-height)] [font-style:var(--headline-text-font-style)]">
              Why Good Nutrition Is Worth the Investment
            </h2>

            {/* Impact Cards */}
            {impactCards.map((card, index) => (
              <div
                key={`impact-card-${index}`}
                className={`absolute w-[420px] h-[150px] top-[606px] ${card.left}`}
              >
                <Card className="relative h-[150px] bg-off-white">
                  <CardContent className="p-0">
                    <div className="absolute w-[412px] top-1 left-px font-copy-text-01 font-[number:var(--copy-text-01-font-weight)] text-[#000000] text-[length:var(--copy-text-01-font-size)] text-center tracking-[var(--copy-text-01-letter-spacing)] leading-[var(--copy-text-01-line-height)] [font-style:var(--copy-text-01-font-style)]">
                      {card.title}
                    </div>
                  </CardContent>
                </Card>
                <img
                  className="absolute w-[420px] h-[312px] top-[-498px] left-0"
                  alt="Sec ill"
                  src={card.image}
                />
              </div>
            ))}

            {/* Holanathi Logo 2 */}
            <img
              className="absolute w-[284px] h-9 top-[520px] left-[4447px]"
              alt="Holanathi"
              src="/figmaAssets/holanathi-01.svg"
            />

            {/* Impact Section Headline */}
            <h2 className="absolute w-[375px] top-[142px] left-[4447px] font-headline-text font-[number:var(--headline-text-font-weight)] text-[#000000] text-[length:var(--headline-text-font-size)] tracking-[var(--headline-text-letter-spacing)] leading-[var(--headline-text-line-height)] [font-style:var(--headline-text-font-style)]">
              The Impact of Good.
            </h2>

            {/* Statistics Cards */}
            {statisticsData.map((stat, index) => (
              <Card
                key={`stat-card-${index}`}
                className={`absolute w-[420px] h-[150px] top-[645px] ${stat.left} bg-off-white`}
              >
                <CardContent className="p-0 relative">
                  <div className="absolute top-6 left-[148px] [font-family:'Roboto_Serif',Helvetica] font-normal text-[#000000] text-4xl text-center tracking-[0.10px] leading-9">
                    <span className="tracking-[0.04px] leading-[46px]">
                      {stat.value}
                      <br />
                    </span>
                    <span className="font-[number:var(--copy-text-02-font-weight)] text-[length:var(--copy-text-02-font-size)] tracking-[var(--copy-text-02-letter-spacing)] leading-[var(--copy-text-02-line-height)] font-copy-text-02 [font-style:var(--copy-text-02-font-style)]">
                      {stat.description}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Special Vector Card */}
            <Card className="absolute w-[420px] h-[150px] top-[645px] left-[1574px] bg-off-white">
              <CardContent className="p-0">
                <img
                  className="absolute w-[90px] h-[90px] top-[30px] left-1"
                  alt="Vector"
                  src="/figmaAssets/vector-4.svg"
                />
              </CardContent>
            </Card>

            {/* Descriptive Text */}
            <p className="absolute w-[396px] top-[68px] left-[1578px] font-copy-text-03 font-[number:var(--copy-text-03-font-weight)] text-[#000000] text-[length:var(--copy-text-03-font-size)] tracking-[var(--copy-text-03-letter-spacing)] leading-[var(--copy-text-03-line-height)] [font-style:var(--copy-text-03-font-style)]">
              <span className="font-[number:var(--copy-text-03-font-weight)] leading-[var(--copy-text-03-line-height)] font-copy-text-03 [font-style:var(--copy-text-03-font-style)] tracking-[var(--copy-text-03-letter-spacing)] text-[length:var(--copy-text-03-font-size)]">
                From one child to many, Holanathi fuels change — nourishing
                young lives and uplifting entire communities with every meal.
              </span>
              <span className="font-[number:var(--copy-text-03-font-weight)] leading-[var(--copy-text-03-line-height)] font-copy-text-03 [font-style:var(--copy-text-03-font-style)] tracking-[var(--copy-text-03-letter-spacing)] text-[length:var(--copy-text-03-font-size)]">
                {"  "}Without this life-sustaining work, countless children
                would face a losing battle against these odds. Circumstances no
                child should ever know.
              </span>
            </p>
          </div>
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </section>
  );
};
