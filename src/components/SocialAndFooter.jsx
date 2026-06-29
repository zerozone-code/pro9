import React from "react";

const SocialAndFooter = () => {
  return (
    <footer
      id="contact"
      className=" mt-20 bg-black/5 dark:bg-white/5 border-t bordre-black/5 dark:border-white/5 pt-16 pb-8 px-6"
    >
      <div className=" max-w-6xl mx-auto flex flex-col items-center text-center space-y-8">
        <div className=" space-y-2">
          <h2 className=" text-2xl font-black text-text-body">
            FOLLOW US ON SOCIALS
          </h2>
          <p className=" text-xs text-gray-400 font-bold uppercase tracking-widest">
            Connect with our digital community grid
          </p>
        </div>

        {/* social link badges */}
        <div className=" flex flex-wrap justify-center gap-4">
          {/* <a
            href=""
            className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-vlue-700 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-md"
          >
            📺 Faebook
          </a> */}
          <a
            target="_blank"
            href="https://www.tiktok.com/@pro9mobile"
            className=" px-6 py-3 rounded-2xl bg-zinc-900 hover:bg-black text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-md border border-white/10"
          >
            🎵 TikTok (273.7K+ Followers)
          </a>
        </div>

        <div className="w-full h-px bg-black/5 dark:bg-white/5 my-4"></div>
        {/* footer */}
        <div className="pt-8 w-full flex flex-col sm:flex-row justify-between items-center  text-xs text-gray-400 font-bold upprecase tracking-wider gap-4">
          <div>
            © {new Date().getFullYear()} PRO 9 MOBILE MANDALAY. All Rights
            Reserved.
          </div>
          <div className=" text-brand-blue">Developed with Precision</div>
        </div>
      </div>
    </footer>
  );
};

export default SocialAndFooter;
