import { motion } from "motion/react";
import React from "react";
import LOGO from "../assets/logo.jpeg";
import overlay from "../assets/pro9.jpg";
const Hero = () => {
  return (
    <section
      id="hero"
      className=" pt-40 pb-20 px-6 max-w-6xl 
      mx-auto grid grid-cols1 md:grid-cols-2 gap-12 items-center"
    >
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className=" space-y-6"
      >
        <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 text-brand-blue text-xs font-black uppercase tracking-wider">
          Premium Mobile Store in Mandalay 🎉
        </span>
        <h1 className=" text-4xl sm:text-6xl font-black tracking-tight text-text-body">
          PRO 9{" "}
          <span className=" text-brand-blue bg-linear-to-r from-blue-600 to-cyan-400 bg-clip-text text-transparent">
            MOBILE
          </span>{" "}
          MANDALAY
        </h1>
        <p className=" text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
          လူကြီးမင်းတို့ရဲ့ စိတ်တိုင်းကျ နောက်ဆုံးပေါ် စမတ်ဖုန်းမျိုးစုံနှင့်
          ဖုန်းအပိုပစ္စည်းများကို ယုံကြည်စိတ်ချစွာ တစ်နေရာတည်းတွင် စုံစုံလင်လင်
          ဝယ်ယူရရှိနိုင်သော မန္တလေးမြို့ရဲ့ အကောင်းဆုံး မိုဘိုင်းစင်တာ
          ဖြစ်ပါတယ်။
        </p>
        <div className=" pt-2">
          <a
            href="#contact"
            className=" px-8 py-4 bg-brand-blue hover-bg-brand-700 text-white font-black uppercase text-xs tracking-wider rounded-2xl shadow-lg shadow-blue-500/20 inline-block transition-all"
          >
            Contact Us Now 🚀
          </a>
        </div>
      </motion.div>

      {/* side */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        // 💡 style ထဲမှာ background ရိုက်ထည့်ပြီး absolute overlay တွေနဲ့ ပုံပေါ်မှာ စာပေါ်အောင် ဖန်တီးထားပါတယ်
        style={{
          backgroundImage: `url(${overlay})`,
        }}
        className="relative h-90 sm:h-100 rounded-3xl bg-cover bg-center flex items-center justify-center overflow-hidden shadow-2xl group"
      >
        {/* 💡 အရေးကြီးဆုံးအကွက်: နောက်ခံပုံကြောင့် အပေါ်ကစာသားတွေ ဖတ်ရခက်မသွားအောင် အမည်းရောင် Dark Overlay ခံပေးထားတာပါ */}
        <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/60 to-blue-950/80 transition-opacity duration-500 group-hover:opacity-50" />

        {/* Radiant Blue Glow Element */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.25)_0%,transparent_70%)] animate-pulse" />

        {/* Front Content Container */}
        <div className="text-center space-y-4 z-10 flex flex-col items-center">
          {/* P9 Logo Circle Image */}
          {/* <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-gradient-to-br from-blue-500 to-blue-900 border-2 border-white/20 flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform duration-500">
            <img
              src={LOGO}
              alt="PRO 9 Logo"
              className="w-full h-full object-cover scale-105"
            />
          </div> */}

          {/* Text Layer over Background Image */}
          <div className="space-y-1">
            <div className="text-3xl font-black text-white select-none tracking-wider drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] group-hover:tracking-widest transition-all duration-500 uppercase">
              PRO 9 MOBILE
            </div>
            <p className="text-brand-light-blue font-bold tracking-widest text-[10px] sm:text-xs uppercase bg-black/40 dark:bg-blue-500/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 inline-block">
              Authentic & Warranty
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
