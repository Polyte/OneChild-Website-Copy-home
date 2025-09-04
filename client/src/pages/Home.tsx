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
            <img className="w-32 h-8" alt="One child logo" src="/attached_assets/90_992_1756990882161.png" />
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
            <footer className="w-full bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 text-gray-800 flex-shrink-0">
              {/* Main Footer Content */}
              <div className="px-8 py-12">
                <div className="max-w-6xl mx-auto">
                  {/* Logo and Social Icons */}
                  <div className="flex flex-col items-center mb-8">
                    <div className="flex items-center mb-6">
                      <img className="w-32 h-16" alt="One child logo" src="/attached_assets/90_992_1756990882161.png" />
                    </div>
                    
                    {/* Social Icons */}
                    <div className="flex space-x-4 mb-8">
                      <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm">f</span>
                      </div>
                      <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm">in</span>
                      </div>
                      <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm">@</span>
                      </div>
                      <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm">▶</span>
                      </div>
                    </div>
                  </div>

                  {/* Navigation and Copyright */}
                  <div className="border-t border-gray-700 pt-6">
                    <div className="flex flex-col md:flex-row justify-between items-center mb-6">
                      {/* Navigation Links */}
                      <nav className="flex flex-wrap justify-center md:justify-start space-x-6 mb-4 md:mb-0">
                        <a href="#" className="text-gray-700 hover:text-gray-900 text-sm">Contact</a>
                        <a href="#" className="text-gray-700 hover:text-gray-900 text-sm">News</a>
                        <a href="#" className="text-gray-700 hover:text-gray-900 text-sm">Events</a>
                        <a href="#" className="text-gray-700 hover:text-gray-900 text-sm">Newsletter</a>
                        <a href="#" className="text-gray-700 hover:text-gray-900 text-sm">Terms of use</a>
                        <a href="#" className="text-gray-700 hover:text-gray-900 text-sm">Policies</a>
                      </nav>
                      
                      {/* Copyright */}
                      <p className="text-gray-700 text-sm">© 2025 Holanathi (Pty) Ltd.</p>
                    </div>

                    {/* Newsletter Subscription */}
                    <div className="flex flex-col md:flex-row justify-between items-center">
                      <p className="text-gray-700 text-sm mb-4 md:mb-0">Get the latest news and more by subscribing to our newsletter.</p>
                      <div className="flex">
                        <input 
                          type="email" 
                          placeholder="Your email" 
                          className="px-4 py-2 border-b border-gray-700 bg-transparent text-gray-800 placeholder-gray-600 focus:outline-none focus:border-gray-900 mr-4"
                        />
                        <button className="bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-900 transition-colors">
                          Subscribe
                        </button>
                      </div>
                    </div>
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
