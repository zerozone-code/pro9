import { motion } from "motion/react";
import React from "react";
const InfoSection = () => {
  return (
    <section id="about" className=" py-20 px-6 max-w-6xl mx-auto">
      <div className=" grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* address card */}
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          className=" p-8 rounded-3xl bg-white dark:bg-[#101725] border border-black/5 dark:border-white/5 shadow-xl flex gap-6 items-start "
        >
          <div className=" p-4 rounded-2xl bg-blue-500/10 text-brand-blue text-2xl">
            📍
          </div>
          <div className=" space-y-2">
            <h3 className="font-black  text-lg text-text-body uppercase tracking-wider">
              Our Shop Location
            </h3>
            <p className=" text-gray-600 dark:text-gray-400 font-bold text-base leading-relaxed">
              ၈၂ လမ်း၊ ၃၁ လမ်းထောင့်၊ မန္တလေးမြို့
            </p>
            <span className=" text-xs text-brand-blue font-bold uppercase tracking-wider block pt-2">
              Mandalay Branch
            </span>
          </div>
        </motion.div>

        {/* contact phone card */}
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          transition={{ delay: 0.1 }}
          className=" p-8 rounded-3xl bg-white dark:bg-[#101725] border border-black/5 dark:border-white/5 shadow-xl flex gap-6 items-start"
        >
          <div className="p-4 rounded-2xl bg-cyan-500/10 text-cyan-500 text-2xl">
            📞
          </div>
          <div className=" space-y-2">
            <h3 className=" font-black text-lg text-text-body uppercase tracking-wider">
              Phone & Viber
            </h3>
            <div className="space-y-1 font-black text-lg text-brand-blue">
              <a href="tel:09982849292" className=" block hover:underline">
                09-982849292
              </a>
              <a href="tel:09881602277" className=" block hover:underline">
                09-881602277 (Viber)
              </a>
            </div>
            <span className=" text-xs text-gray-400 font-bold uppercaase block pt-1">
              အမြန်ဆက်သွယ်မေးမြန်းနိုင်ပါသည်
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InfoSection;
