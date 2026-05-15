import { useEffect, useRef } from "react";
import config from "../config";
import Accordion from "./Accordion";

function useFadeIn() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

export default function DeviceMockup() {
  const tabletRef = useFadeIn();
  const phoneRef = useFadeIn();

  return (
    <>
      {/* Slim custom scrollbar styles */}
      <style>
        {`
          .custom-scrollbar::-webkit-scrollbar {
            width: 4px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: transparent;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background-color: #555;
            border-radius: 10px;
          }
          /* Firefox */
          .custom-scrollbar {
            scrollbar-width: thin;
            scrollbar-color: #555 transparent;
          }
        `}
      </style>

      <div className="relative flex items-center justify-center min-h-[400px] lg:min-h-[550px] px-6 sm:px-10 lg:px-16 py-8 lg:py-0 overflow-x-hidden">
        {/* Tablet wrapper */}
        <div
          ref={tabletRef}
          className="fade-in-right relative w-full max-w-[300px] lg:max-w-sm lg:mr-auto"
        >
          {/* Tablet device */}
          <div className="bg-black rounded-[32px] p-3 shadow-2xl max-h-[560px] flex flex-col">
            <div className="flex justify-center mb-2 shrink-0">
              <div className="w-24 h-1.5 bg-gray-700 rounded-full" />
            </div>

            <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl overflow-y-auto min-h-0 flex-1 custom-scrollbar">
              <div className="p-4 sm:p-5">
                {/* ... rest of tablet content unchanged ... */}
                <div className="flex justify-between items-center mb-4 text-[10px] text-gray-500 dark:text-gray-400">
                  <span className="font-semibold">9:41</span>
                  <div className="flex items-center gap-1.5">
                    <svg
                      className="w-3.5 h-2.5"
                      viewBox="0 0 14 10"
                      fill="currentColor"
                    >
                      <rect x="0.5" y="3.5" width="3" height="6" rx="0.5" />
                      <rect x="4.5" y="2" width="3" height="8" rx="0.5" />
                      <rect x="8.5" y="0.5" width="3" height="9" rx="0.5" />
                      <rect x="12" y="0" width="2" height="2" rx="1" />
                    </svg>
                    <svg
                      className="w-3 h-3"
                      viewBox="0 0 12 12"
                      fill="currentColor"
                    >
                      <path d="M6 0C4.5 0 3 1.5 3 3v2H2v7h8V5H9V3c0-1.5-1.5-3-3-3zm0 1.5c.8 0 1.5.7 1.5 1.5v2h-3V3c0-.8.7-1.5 1.5-1.5z" />
                    </svg>
                  </div>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-4">
                  {config.tabletUI.libraryTitle}
                </h3>

                <div className="mb-4">
                  <p className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Quick Actions
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {config.tabletUI.quickActions.map((action) => (
                      <span
                        key={action}
                        className="px-2.5 py-1 bg-gold/15 text-gold-800 dark:text-gold-300 rounded-full text-[11px] font-medium"
                      >
                        {action}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Recent Updates
                  </p>
                  <div className="space-y-1.5">
                    {config.tabletUI.recentUpdates.map((update, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 text-[11px] text-gray-700 dark:text-gray-300"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0 mt-1" />
                        {update}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Upcoming Features
                  </p>
                  <Accordion items={config.features} />
                </div>
              </div>
            </div>

            <div className="flex justify-center mt-2 shrink-0">
              <div className="w-8 h-8 rounded-full border-2 border-gray-600" />
            </div>
          </div>

          {/* Phone mockup - moved to the right */}
          <div
            ref={phoneRef}
            className="fade-in-up hidden lg:block mt-4 lg:mt-0 lg:absolute lg:-bottom-2 lg:-right-24 xl:-right-26 w-[150px]"
            style={{ aspectRatio: "9 / 19.5" }}
          >
            <div className="bg-black rounded-[36px] p-[5px] shadow-2xl w-full h-full flex flex-col overflow-hidden">
              {/* Top bezel (earpiece + front camera) */}
              <div className="h-[12px] bg-black flex items-center justify-center relative shrink-0">
                <div className="w-[30px] h-[2px] bg-gray-500 rounded-full" />
                <div className="absolute left-[calc(50%-24px)] top-1/2 -translate-y-1/2 w-[3px] h-[3px] bg-gray-600 rounded-full" />
              </div>

              {/* Screen - now scrollable with slim scrollbar */}
              <div className="flex-1 bg-white dark:bg-gray-900 rounded-[16px] overflow-y-auto flex flex-col mx-[2px] px-3 pt-1 pb-2 custom-scrollbar">
                {/* Status bar */}
                <div className="flex justify-between items-center mb-2 text-[7px] text-gray-500 dark:text-gray-400">
                  <span className="font-semibold">9:41</span>
                  <div className="flex items-center gap-1">
                    <svg
                      className="w-2.5 h-1.5"
                      viewBox="0 0 10 6"
                      fill="currentColor"
                    >
                      <rect x="0.5" y="1.5" width="1.5" height="4" rx="0.25" />
                      <rect x="3" y="0.75" width="1.5" height="4.5" rx="0.25" />
                      <rect x="5.5" y="0" width="1.5" height="5" rx="0.25" />
                      <rect x="8" y="0.5" width="1.5" height="4.5" rx="0.25" />
                    </svg>
                    <svg
                      className="w-2 h-2"
                      viewBox="0 0 10 10"
                      fill="currentColor"
                    >
                      <path d="M5 0C3.8 0 2.5 1.2 2.5 2.5v1.5H1.5v6h7V4H7.5V2.5C7.5 1.2 6.2 0 5 0zm0 1c.7 0 1.3.6 1.3 1.3v1.5H3.7V2.5c0-.7.6-1.3 1.3-1.3z" />
                    </svg>
                  </div>
                </div>

                {/* Login UI */}
                <div className="flex flex-col items-center text-center flex-1 justify-center -mt-2">
                  <div className="w-7 h-7 bg-gold rounded-lg flex items-center justify-center mb-1.5">
                    <svg
                      className="w-3.5 h-3.5 text-black"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path d="M10 2L2 6v8l8 4 8-4V6l-8-4zm0 2.5L15.5 8 10 11.5 4.5 8 10 4.5zM4 9.5l5.5 3.5v4L4 13.5v-4zm7.5 3.5l5.5-3.5v4L11.5 17v-4z" />
                    </svg>
                  </div>

                  <h3 className="text-[9px] font-bold text-gray-900 dark:text-white mb-0.5">
                    {config.app.name}
                  </h3>
                  <p className="text-[7px] text-gray-500 dark:text-gray-400 mb-2">
                    Sign in to your account
                  </p>

                  <div className="w-full mb-1">
                    <input
                      type="email"
                      readOnly
                      value="user@email.com"
                      className="w-full px-2 py-1 text-[7px] bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded text-gray-900 dark:text-gray-100 focus:outline-none"
                    />
                  </div>

                  <div className="w-full mb-1.5">
                    <input
                      type="password"
                      readOnly
                      value="········"
                      className="w-full px-2 py-1 text-[7px] bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded text-gray-900 dark:text-gray-100 focus:outline-none"
                    />
                  </div>

                  <button className="w-full py-1 bg-gold hover:bg-yellow-500 text-black font-bold text-[7px] rounded transition-colors mb-1">
                    Sign In
                  </button>

                  <p className="text-[7px] text-gray-400 dark:text-gray-500">
                    Don&apos;t have an account?{" "}
                    <span className="text-gold font-semibold">Sign Up</span>
                  </p>
                </div>
              </div>

              <div className="h-[12px] bg-black flex items-center justify-center shrink-0">
                <div className="w-[18px] h-[18px] flex items-center justify-center"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Notification: New insight */}
        <div className="hidden sm:block absolute top-[10%] left-1 lg:left-4 animate-float">
          <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg px-3 py-2 text-[11px] font-medium text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 whitespace-nowrap">
            <span className="text-gold mr-1">&#9679;</span> New insight ready
          </div>
        </div>

        {/* Floating Notification: Streak */}
        <div className="hidden sm:block absolute top-[35%] right-1 lg:right-4 animate-float-delayed">
          <div className="bg-gold shadow-lg rounded-lg px-3 py-2 text-[11px] font-bold text-black whitespace-nowrap">
            &#x1F525; 3-day streak!
          </div>
        </div>
      </div>
    </>
  );
}
