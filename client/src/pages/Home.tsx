import React from "react";
import { CommunitySection } from "./sections/CommunitySection";
import { ContactSection } from "./sections/ContactSection";
import { ImpactSection } from "./sections/ImpactSection";
import { StoriesSection } from "./sections/StoriesSection";
import { TestimonialSliderSection } from "./sections/TestimonialSliderSection";
import { VideoSection } from "./sections/VideoSection";

export const Home = (): JSX.Element => {
  return (
    <main className="bg-white w-full h-screen overflow-hidden">
      <div className="bg-white w-full max-w-[1440px] mx-auto relative h-full flex">
        {/* Fixed Left sidebar */}
        <aside className="w-[65px] flex-shrink-0 fixed left-0 top-0 h-full z-20">
          <img
            className="w-[65px] h-full object-cover"
            alt="Left bar"
            src="/figmaAssets/left-bar.svg"
          />
        </aside>

        {/* Main content area */}
        <div className="flex-1 ml-[65px] relative h-full overflow-hidden">
          {/* Fixed Logo */}
          <div className="fixed top-5 right-[34px] z-30">
            <img className="w-32 h-8" alt="One child logo" src="/attached_assets/90_992_1756989322896.png" />
          </div>

          {/* Scrollable Sections Container */}
          <div className="h-full overflow-y-auto overflow-x-hidden">
            {/* Sections in order from image */}
            <section className="w-full h-[870px] flex-shrink-0">
              <TestimonialSliderSection />
            </section>

            <section className="w-full h-[870px] flex-shrink-0">
              <StoriesSection />
            </section>

            <section className="w-full h-[870px] flex-shrink-0">
              <CommunitySection />
            </section>

            <section className="w-full h-[870px] flex-shrink-0">
              <VideoSection />
            </section>

            <section className="w-full h-[870px] flex-shrink-0">
              <ContactSection />
            </section>

            <section className="w-full h-[870px] flex-shrink-0">
              <ImpactSection />
            </section>

            {/* Footer */}
            <footer className="w-full bg-gray-900 text-white p-8 flex-shrink-0">
              <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center">
                  <div className="mb-4 md:mb-0">
                    <img className="w-24 h-6" alt="One child logo" src="/attached_assets/90_992_1756989322896.png" />
                  </div>
                  <div className="text-center md:text-right">
                    <p className="text-sm text-gray-300">
                      OneChild Campaign - Supporting children worldwide
                    </p>
                    <p className="text-xs text-gray-400 mt-2">
                      © 2024 OneChild. All rights reserved.
                    </p>
                  </div>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </main>
  );
};
