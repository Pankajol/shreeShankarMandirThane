"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen, Music, Star,  Quote } from 'lucide-react';

// ... आपका DAILY_AARTIES डेटा यहाँ आएगा (जो मैंने पिछले जवाब में दिया था) ...
const DAILY_AARTIES = [
  {
    id: 'ganesh',
    name: "श्री गणेश जी की आरती",
    god: "गणेश",
    emoji: "🐘",
    color: "#c2410c",
    bg: "#fff7ed",
    accent: "#ea580c",
    time: "07:30 AM",
    category: "morning",
    mantra: "श्री गणेशाय नमः ॥",
    about: "भगवान गणेश बुद्धि, ज्ञान और नई शुरुआत के देवता हैं। वे 'विघ्नहर्ता' हैं, जो जीवन की सभी बाधाओं को दूर करते हैं। उनका गज-मुख (हाथी का सिर) अपार बुद्धि का प्रतीक है और उनका बड़ा पेट पूरे ब्रह्मांड को अपने भीतर समाहित करने की शक्ति को दर्शाता है।",
    story: "एक बार शिव और पार्वती ने अपने दोनों पुत्रों, गणेश और कार्तिकेय के बीच एक प्रतियोगिता रखी—जो पूरे ब्रह्मांड के तीन चक्कर सबसे पहले लगाएगा, वही प्रथम पूज्य कहलाएगा। कार्तिकेय अपने मयूर पर निकल पड़े, लेकिन गणेश जी ने चतुराई से अपने माता-पिता के चारों ओर चक्कर लगाए, यह कहते हुए कि उनके चरणों में ही पूरा ब्रह्मांड है। उनकी इस भक्ति और बुद्धि से प्रसन्न होकर उन्हें 'प्रथम पूज्य' होने का वरदान मिला।",
    content: `जय गणेश, जय गणेश, जय गणेश देवा ।...`,
    vandana: `वक्रतुंड महाकाय सूर्यकोटि समप्रभ...`
  },
  {
    id: 'shiva',
    name: "आरती शिवजी की",
    god: "शिव",
    emoji: "🔱",
    color: "#1e40af",
    bg: "#eff6ff",
    accent: "#2563eb",
    time: "08:00 AM",
    category: "morning",
    mantra: "ॐ नमः शिवाय ॥",
    about: "शिव 'महादेव' हैं, जो संहार और पुनर्जन्म के देवता हैं। वे वैराग्य और ध्यान के प्रतीक हैं। उनके माथे पर चंद्रमा मन की शांति, गंगा ज्ञान की पवित्रता और तीसरा नेत्र अज्ञान को भस्म करने वाली अंतर्दृष्टि का प्रतीक है।",
    story: "समुद्र मंथन के दौरान जब 'हलाहल' नामक भयंकर विष निकला, जिससे पूरी सृष्टि जलने लगी, तब भगवान शिव ने संसार को बचाने के लिए उस विष को स्वयं पी लिया। माता पार्वती ने विष को उनके गले में ही रोक दिया, जिससे उनका कंठ नीला पड़ गया और वे 'नीलकंठ' कहलाए। यह कहानी हमें दूसरों के कल्याण के लिए त्याग करना सिखाती है।",
    content: `ॐ जय शिव ओंकारा...`,
    vandana: `त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्...`
  },
  {
    id: 'vishnu',
    name: "भगवान विष्णु जी की आरती",
    god: "विष्णु",
    emoji: "🪷",
    color: "#6d28d9",
    bg: "#f5f3ff",
    accent: "#7c3aed",
    time: "08:30 AM",
    category: "morning",
    mantra: "ॐ नमो नारायणाय ॥",
    about: "भगवान विष्णु इस ब्रह्मांड के संरक्षक और पालनकर्ता हैं। वे क्षीर सागर में शेषनाग पर विराजमान हैं। उनके चार हाथों में शंख (ध्वनि), चक्र (समय), गदा (शक्ति) और कमल (पवित्रता) हैं। वे धर्म की स्थापना के लिए समय-समय पर अवतार लेते हैं।",
    story: "जब राक्षस राज हिरण्यकश्यप ने अपने पुत्र प्रह्लाद को विष्णु भक्ति से रोकने के लिए उसे खंभे से बांध दिया, तब भगवान विष्णु ने 'नरसिंह' अवतार (आधा मनुष्य, आधा शेर) लिया और सांयकाल के समय देहरी पर बैठकर अधर्म का विनाश किया। यह कहानी सिद्ध करती है कि ईश्वर सदैव अपने भक्तों की रक्षा के लिए तत्पर रहते हैं।",
    content: `ॐ जय जगदीश हरे...`,
    vandana: `शान्ताकारं भुजगशयनं पद्मनाभं सुरेशम्...`
  },
  {
    id: 'ambe',
    name: "अम्बे जी की आरती",
    god: "अम्बे माँ",
    emoji: "🦁",
    color: "#be123c",
    bg: "#fff1f2",
    accent: "#e11d48",
    time: "07:00 PM",
    category: "evening",
    mantra: "ॐ जय अम्बे गौरी ॥",
    about: "माता अम्बे या दुर्गा, शक्ति और करुणा का संगम हैं। वे ब्रह्मांड की आदिशक्ति हैं जो बुराई का दमन और भक्तों का मातृत्व भाव से पोषण करती हैं। उनका सिंह पर सवार होना निर्भयता और शक्ति पर नियंत्रण का प्रतीक है।",
    story: "महिषासुर नामक राक्षस ने वरदान पाकर देवताओं को स्वर्ग से निकाल दिया था। तब ब्रह्मा, विष्णु और महेश की संयुक्त शक्तियों से माँ दुर्गा का प्राकट्य हुआ। उन्होंने नौ दिनों तक भीषण युद्ध कर महिषासुर का वध किया, जिसके उपलक्ष्य में हम 'नवरात्रि' और 'विजयादशमी' मनाते हैं।",
    content: `जय अम्बे गौरी, मैया जय श्यामा गौरी...`
  },
  {
    id: 'hanuman',
    name: "आरती कीजै हनुमान लला की",
    god: "हनुमान",
    emoji: "🌅",
    color: "#b45309",
    bg: "#fffbeb",
    accent: "#d97706",
    time: "08:00 PM",
    category: "evening",
    mantra: "जय श्री राम ॥",
    about: "हनुमान जी बल, बुद्धि और भक्ति के साक्षात अवतार हैं। वे भगवान राम के परम भक्त और 'अष्ट सिद्धि नौ निधि' के दाता हैं। उन्हें चिरंजीवी माना जाता है, जो आज भी पृथ्वी पर धर्म की रक्षा के लिए मौजूद हैं।",
    story: "बचपन में हनुमान जी ने सूर्य को एक मीठा फल समझकर उसे निगलने के लिए उड़ान भरी थी। जब इंद्र ने उन्हें रोकने के लिए वज्र का प्रहार किया, तो वे मूर्छित हो गए। तब पवन देव ने वायु रोक दी। बाद में सभी देवताओं ने उन्हें अपनी शक्तियां प्रदान कीं, जिससे वे अजेय और सर्वशक्तिमान बन गए।",
    content: `आरती कीजै हनुमान लला की...`,
    chalisa: true
  },
  {
    id: 'ramlalla',
    name: "श्री रामलला की आरती",
    god: "राम",
    emoji: "🏹",
    color: "#15803d",
    bg: "#f0fdf4",
    accent: "#16a34a",
    time: "06:00 AM",
    category: "morning",
    mantra: "जय श्री राम ॥",
    about: "भगवान राम 'मर्यादा पुरुषोत्तम' हैं। वे धर्म, नैतिकता और आदर्श पुत्र, पति और राजा के प्रतीक हैं। उनका जीवन हमें सिखाता है कि कठिन परिस्थितियों में भी अपने धर्म और सत्य के मार्ग से विचलित नहीं होना चाहिए।",
    story: "अपने पिता राजा दशरथ के वचन को निभाने के लिए, राम जी ने राजपाट त्याग कर 14 वर्ष का वनवास स्वीकार किया। वनवास के दौरान उन्होंने रावण जैसे अधर्मी का संहार किया और विभीषण जैसे भक्त को शरण दी। उनका राज्य 'रामराज्य' आज भी आदर्श शासन का उदाहरण माना जाता है।",
    content: `आरती कीजे श्री रामलला की...`
  }
];
export default function DeitiesPage() {
  const [selectedDeity, setSelectedDeity] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'aarti' | 'about' | 'story'>('about');
  const [fontSize, setFontSize] = useState(20);

  return (
    <div className="min-h-screen bg-[#fffaf5] pt-20 px-6">
      {/* ... Deities Grid (वही रहेगा जो पहले था) ... */}
      <div className="grid md:grid-cols-3 gap-8">
        {DAILY_AARTIES.map((deity) => (
          <div 
            key={deity.id} 
            onClick={() => { setSelectedDeity(deity); setActiveTab('about'); }}
            className="cursor-pointer p-8 bg-white rounded-[3rem] border border-orange-100 shadow-xl hover:scale-105 transition-all"
          >
            <div className="text-5xl mb-4">{deity.emoji}</div>
            <h3 className="text-2xl font-black text-orange-950">{deity.god}</h3>
            <p className="text-orange-600 font-bold text-xs uppercase mt-2">विवरण देखें →</p>
          </div>
        ))}
      </div>

      {/* --- Advanced Details Modal --- */}
      <AnimatePresence>
        {selectedDeity && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-orange-950/90 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setSelectedDeity(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 100 }} animate={{ scale: 1, y: 0 }}
              className="bg-white w-full max-w-4xl max-h-[90vh] rounded-[4rem] overflow-hidden shadow-2xl relative flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div 
                style={{ background: `linear-gradient(135deg, ${selectedDeity.color}, ${selectedDeity.accent})` }}
                className="p-10 text-white text-center relative"
              >
                <button onClick={() => setSelectedDeity(null)} className="absolute top-8 right-8 p-3 bg-white/20 rounded-full hover:rotate-90 transition-all"><X /></button>
                <div className="text-6xl mb-4">{selectedDeity.emoji}</div>
                <h2 className="text-4xl font-black italic">{selectedDeity.name}</h2>
                <p className="text-sm opacity-90 mt-2 font-bold uppercase tracking-[0.2em]">{selectedDeity.mantra}</p>
              </div>

              {/* Advanced Navigation Tabs */}
              <div className="flex bg-orange-50 p-2 border-b border-orange-100">
                <button 
                  onClick={() => setActiveTab('about')}
                  className={`flex-1 py-4 rounded-3xl font-black text-xs uppercase flex items-center justify-center gap-2 transition-all ${activeTab === 'about' ? 'bg-white text-orange-600 shadow-md' : 'text-gray-400'}`}
                >
                  <Star size={16} /> परिचय (About)
                </button>
                <button 
                  onClick={() => setActiveTab('story')}
                  className={`flex-1 py-4 rounded-3xl font-black text-xs uppercase flex items-center justify-center gap-2 transition-all ${activeTab === 'story' ? 'bg-white text-orange-600 shadow-md' : 'text-gray-400'}`}
                >
                  <BookOpen size={16} /> पौराणिक कथा (Story)
                </button>
                <button 
                  onClick={() => setActiveTab('aarti')}
                  className={`flex-1 py-4 rounded-3xl font-black text-xs uppercase flex items-center justify-center gap-2 transition-all ${activeTab === 'aarti' ? 'bg-white text-orange-600 shadow-md' : 'text-gray-400'}`}
                >
                  <Music size={16} /> आरती (Aarti)
                </button>
              </div>

              {/* Font Control */}
              <div className="px-10 py-4 bg-white flex items-center gap-4 border-b border-orange-50">
                <span className="text-xs font-bold text-gray-400">TEXT SIZE</span>
                <input type="range" min="16" max="32" value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="flex-1 accent-orange-600" />
              </div>

              {/* Content Area */}
              <div className="flex-1 overflow-y-auto p-10 md:p-16 custom-scrollbar bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]">
                <AnimatePresence mode="wait">
                  {activeTab === 'about' && (
                    <motion.div key="about" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                      <div className="flex items-center gap-3 text-orange-600 border-b border-orange-100 pb-4">
                        <Quote size={32} className="opacity-20" />
                        <h4 className="text-xl font-black uppercase tracking-tighter">स्वरूप और महत्व</h4>
                      </div>
                      <p style={{ fontSize: `${fontSize}px` }} className="text-gray-800 leading-[1.8] font-medium italic">
                        {selectedDeity.about}
                      </p>
                    </motion.div>
                  )}

                  {activeTab === 'story' && (
                    <motion.div key="story" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                      <div className="flex items-center gap-3 text-orange-600 border-b border-orange-100 pb-4">
                        <BookOpen size={24} />
                        <h4 className="text-xl font-black uppercase tracking-tighter">पावन कथा</h4>
                      </div>
                      <p style={{ fontSize: `${fontSize}px` }} className="text-gray-800 leading-[1.8] font-medium">
                        {selectedDeity.story}
                      </p>
                    </motion.div>
                  )}

                  {activeTab === 'aarti' && (
                    <motion.div key="aarti" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="text-center">
                      <div style={{ fontSize: `${fontSize}px` }} className="text-gray-800 whitespace-pre-wrap leading-relaxed font-bold font-serif">
                        {selectedDeity.content}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-16 pt-10 border-t border-orange-100 text-center">
                  <p className="text-orange-300 font-bold tracking-[1em] text-xl uppercase">🙏 शुभम 🙏</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}