"use client";
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, BookOpen, X, Calendar, ToggleLeft, ToggleRight, MapPin, Play, Radio, Music, Search } from 'lucide-react';



const SUNDAR_KAND = {
  id: 'sundarkand',
  name: "॥ सुन्दरकाण्ड ॥",
  god: "हनुमान",
  emoji: "🕉️",
  color: "#991b1b",
  bg: "#fff1f1",
  accent: "#dc2626",
  time: "विशेष",
  mantra: "श्री रामचरितमानस - पञ्चम सोपान",
  content: `शान्तं शाश्वतमप्रमेयमनघं निर्वाणशान्तिप्रदं
ब्रह्माशम्भुफणीन्द्रसेव्यमनिशं वेदान्तवेद्यं विभुम् ।
रामाख्यं जगदीश्वरं सुरगुरुं मायामनुष्यं हरिं
वन्देऽहं करुणाकरं रघुवरं भूपालचूडामणिम् ॥

॥ चौपाई ॥
जामवंत के बचन सुहाए। सुनि हनुमंत हृदय अति भाए॥
तब लगि मोहि परिखेहु तुम्ह भाई। सहि दुख कंद मूल फल खाई॥`
};
const AARTIES = [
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
    content: `जय गणेश, जय गणेश, जय गणेश देवा ।
माता जाकी पार्वती, पिता महादेवा ॥ जय गणेश....

एक दंत दयावंत, चार भुजा धारी ।
माथे सिंदूर सोहे, मूसे की सवारी ॥ जय गणेश....

पान चढ़े, फल चढ़े, और चढ़े मेवा ।
लड्डुअन का भोग लगे, संत करें सेवा ॥ जय गणेश....

अंधन को आंख देत, कोढ़िन को काया ।
बांझन को पुत्र देत, निर्धन को माया ॥ जय गणेश....

'सूर' श्याम शरण आए, सफल कीजे सेवा ।
भक्तजन तोरि शरण, कृपा राखो देवा ॥ जय गणेश....

दीनन की लाज रखो, शंभु सुतकारी ।
कामना को पूर्ण करो, जाऊं बलिहारी ॥ जय गणेश....`,
    vandana: `वर्णानामर्थसंघानाम् रसानाम् छन्दसामपि ।
मंगलानाम् च कर्तारौ वन्दे वाणीविनायकौ ॥

गजाननं भूतगणादिसेवितं कपित्थजम्बूफल चारु भक्षणम् ।
उमासुतं शोकविनाशकारकं नमामि विघ्नेश्वर पादपंकजम् ॥

वक्रतुंड महाकाय सूर्यकोटि समप्रभ ।
निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥`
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
    content: `ॐ जय शिव ओंकारा, प्रभु हर शिव ओंकारा ।
ब्रह्मा, विष्णु, सदाशिव, अर्धांगी धारा ॥
॥ ॐ हर हर महादेव ॥

एकानन चतुरानन, पंचानन राजे ।
हंसासन, गरुड़ासन, वृषवाहन साजे ॥
॥ ॐ हर हर महादेव ॥

दो भुज चार चतुर्भुज, दस भुज अति सोहे ।
तीनों रूप निरखता, त्रिभुवन मन मोहे ॥
॥ ॐ हर हर महादेव ॥

अक्षमाला, वनमाला, मुण्डमाला धारी ।
चंदन मृगमद सोहे, भोले शुभकारी ॥
॥ ॐ हर हर महादेव ॥

श्वेताम्बर, पीताम्बर, बाघाम्बर अंगे ।
सनकादिक, ब्रह्मादिक, भूतादिक संगे ॥
॥ ॐ हर हर महादेव ॥

कर मध्येच कमंडल, चक्र त्रिशूल धर्ता ।
जगकर्ता, जगहरता, जगपालन कर्ता ॥
॥ ॐ हर हर महादेव ॥

ब्रह्मा विष्णु सदाशिव, जानत अविवेका ।
प्रणवाक्षर के मध्ये, ये तीनों एका ॥
॥ ॐ हर हर महादेव ॥

त्रिगुण स्वामी जी की आरती जो कोई जन गावे ।
कहत शिवानंद स्वामी, सुख-संपति पावे ॥
॥ ॐ हर हर महादेव ॥`,
    vandana: `• महामृत्युंजय मंत्र

त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् ।
उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय मामृतात् ॥`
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
    content: `ॐ जय जगदीश हरे, स्वामी ! जय जगदीश हरे ।
भक्तजनों के संकट, दासजनो के संकट, क्षण में दूर करे ॥
ॐ जय जगदीश हरे...

जो ध्यावे फल पावे, दुख विनसे मन का ।
सुख-संपति घर आवे, कष्ट मिटे तन का ॥
ॐ जय जगदीश हरे...

मात-पिता तुम मेरे, शरण गहूं किसकी ।
तुम विन और न दूजा, आस करूं जिसकी ॥
ॐ जय जगदीश हरे...

तुम पूर्ण परमात्मा, तुम अंतर्यामी ।
पारब्रह्म परमेश्वर, तुम सबके स्वामी ॥
ॐ जय जगदीश हरे...

तुम करुणा के सागर, तुम पालनकर्ता ।
मैं मूरख खल कामी, मैं सेवक तुम स्वामी, कृपा करो भर्ता ॥
ॐ जय जगदीश हरे...

तुम हो एक अगोचर, सबके प्राणपति ।
किस विधि मिलूं दयामय, तुमको मैं कुमति ॥
ॐ जय जगदीश हरे...

दीनबंधु दुखहर्ता, ठाकुर तुम मेरे ।
अपने हाथ उठाओ, अपनी शरण लगाओ, द्वार पड़ा तेरे ॥
ॐ जय जगदीश हरे...

विषय विकार मिटाओ, पाप हरो देवा ।
श्रद्धा-भक्ति बढ़ाओ, संतन की सेवा ॥
ॐ जय जगदीश हरे...

तन-मन-धन और संपति, सब कुछ है तेरा ।
तेरा तुझको अर्पण, क्या लागे मेरा ॥
ॐ जय जगदीश हरे...

श्री जगदीशजी की आरती जो कोई नर गावे ।
कहत शिवानंद स्वामी, सुख-संपति पावे ॥
ॐ जय जगदीश हरे...`,
    vandana: `विष्णु स्तुति श्लोक

शान्ताकारं भुजगशयनं पद्मनाभं सुरेशम्, विश्वाधारं गगनसदृशं मेघवर्णं शुभाङ्गम् ।
लक्ष्मीकान्तं कमलनयनं योगिभिर्ध्यानगम्यम्, वन्दे विष्णुं भवभयहरं सर्वलोकैकनाथम् ॥`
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
    content: `जय अम्बे गौरी, मैया जय श्यामा गौरी ।
तुमको निशिदिन ध्यावत, हरि ब्रह्मा शिवरी ॥
ॐ जय अम्बे गौरी...

मांग सिंदूर विराजत, टीको मृगमद को ।
उज्जवल से दोउ नैना, चंद्रवदन नीको ॥
ॐ जय अम्बे गौरी...

कनक समान कलेवर, रक्ताम्बर राजे ।
रक्तपुष्प गल माला, कंठन पर साजे ॥
ॐ जय अम्बे गौरी...

केहरी वाहन राजत, खड्ग खप्पर धारी ।
सुर-नर-मुनिजन सेवत, तिनके सुखहारी ॥
ॐ जय अम्बे गौरी...

कानन कुण्डल शोभित, नासाग्रे मोती ।
कोटिक चंद्र दिवाकर, सम राजित ज्योति ॥
ॐ जय अम्बे गौरी...

शुभ-निशुंभ विदारे, महिषासुर घाती ।
धूम्र विलोचन नैना, निशिदिन मदमाती ॥
ॐ जय अम्बे गौरी...

चण्ड-मुण्ड संहारे, शोणित बीज हरे ।
मधु-कैटभ दोउ मारे, सुर भयहीन करे ॥
ॐ जय अम्बे गौरी...

ब्रह्माणी, रुद्राणी, तुम कमला रानी ।
आगम निगम बखानी, तुम शिव पटरानी ॥
ॐ जय अम्बे गौरी...

चौंसठ योगिनी मंगल गावें, नृत्य करत भैरव ।
बाजत ताल मृदंगा, अरु बाजत डमरू ॥
ॐ जय अम्बे गौरी...

तुम ही जग की माता, तुम ही हो भरता ।
भक्तन की दुख हरता, सुख संपति करता ॥
ॐ जय अम्बे गौरी...

भुजा चार अति शोभित, वर मुद्रा धारी ।
मनवांछित फल पावत, सेवत नर नारी ॥
ॐ जय अम्बे गौरी...

कंचन थाल विराजत, अगर कपूर बाती ।
श्री मालकेतु में राजत, कोटि रतन ज्योति ॥
ॐ जय अम्बे गौरी...

श्री अम्बे जी की आरती, जो कोई नर गावे ।
कहत शिवानंद स्वामी, सुख-संपति पावे ॥
ॐ जय अम्बे गौरी...`
  },
  {
    id: 'kali',
    name: "माँ काली जी की आरती",
    god: "काली माँ",
    emoji: "⚔️",
    color: "#4c1d95",
    bg: "#faf5ff",
    accent: "#7c3aed",
    time: "07:30 PM",
    category: "evening",
    mantra: "जय माँ काली ॥",
    content: `अंबे तू है जगदंबे काली,
जय दुर्गे खप्पर वाली,
तेरे ही गुण गाएँ भारती ।
ओ मैया हम सब उतारें तेरी आरती ॥

तेरे भक्त जनों पर माता भीड़ पड़ी है भारी ।
दानव दल पर टूट पड़ो माँ करके सिंह सवारी ॥
सौ-सौ सिंहों से भी बलशाली है अष्ट भुजाओं वाली ।
दुखियों के दुखड़े निवारती ।
ओ मैया हम सब उतारें तेरी आरती ॥

माँ बेटे का है इस जग में बड़ा ही निर्मल नाता ।
पूत कपूत सुने हैं पर ना माता सुनी कुमाता ॥
सब पर करुणा दर्शाने वाली अमृत बरसाने वाली ।
दुखियों के दुखड़े निवारती ।
ओ मैया हम सब उतारें तेरी आरती ॥

नहीं माँगते धन और दौलत ना चाँदी ना सोना ।
हम तो माँगे माँ तेरे मन में एक छोटा सा कोना ॥
सबकी बिगड़ी बनाने वाली लाज बचाने वाली ।
सतियों के सत को संवारती ।
ओ मैया हम सब उतारें तेरी आरती ॥

॥ माँ काली जी सब पर अपनी कृपा बनाए रखें ॥
॥ जय माँ काली ॥`
  },
  {
    id: 'krishna',
    name: "श्री कृष्ण जी की आरती",
    god: "कृष्ण",
    emoji: "🪈",
    color: "#0f766e",
    bg: "#f0fdfa",
    accent: "#0d9488",
    time: "08:00 AM",
    category: "morning",
    mantra: "राधे कृष्ण राधे कृष्ण ॥",
    content: `आरती कुंज बिहारी की,
श्री गिरिधर कृष्ण मुरारी की

गले में वैजयंती माला, बजावे मुरली मधुर बाला
श्रवण में कुंडल झलकाला, नंद के आनंद नंदलाला ॥

गगन सम अंगकांति काली, राधिका चमक रही आली
लतन में ठाढ़े वनमाली
भ्रमर सी अलक, कस्तूरी तिलक, चंद्र सी झलक,
ललित छवि श्यामा प्यारी की
श्री गिरिधर कृष्ण मुरारी की ॥

कनक मय मोर मुकुट दिल से, देवता दर्शन को तरसे
गगन सों सुमन राशि बरसे
बजे मृदंग, मधुर मृदंग, ग्वालिनी संग
अतुल रति गोप कुमारी की
श्री गिरिधर कृष्ण मुरारी की ॥

जहाँ ते प्रकट भई गंगा, सकल मलहारिणी श्री गंगा
स्मरण ते होत मोह भंगा,
बसी शिव शीश, जटा के बीच हरे अघ कीच,
चरण छवि श्री बनवारी की
श्री गिरिधर कृष्ण मुरारी की ॥

चमकती उज्जवल तट रेनू, बज रही वृंदावन वेणु
चहुँ दिशि गोपी-ग्वाल धेनु
हँसत मृदु मंद, चाँदनी चंद, कटत भव फंद,
टेर सुन दीन दुखारी की,
श्री गिरिधर कृष्ण मुरारी की ॥

आरती कुंज बिहारी की, श्री गिरिधर कृष्ण मुरारी की ॥`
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
    content: `आरती कीजै हनुमान लला की,
दुष्ट दलन रघुनाथ कला की ।
आरती कीजै हनुमान लला की...

जाके बल से गिरिवर काँपे,
रोग दोष जाके निकट न झाँके ।
अंजिन पुत्र महाबलदाई,
संतन के प्रभु सदा सहाई ॥
आरती कीजै हनुमान लला की...

दे बीरा रघुनाथ पठाए,
लंका जारि सिया सुधि लाए ।
लंका सो कोट समुद्र सी खाई,
जात पवनसुत बार न लाई ॥
आरती कीजै हनुमान लला की...

लंका जारि असुर संहारे,
सिया राम जी के काज सँवारे ।
लक्ष्मण मूर्छित पड़े सकारे,
आनि सजीवन प्राण उबारे ॥
आरती कीजै हनुमान लला की...

पैठ पाताल तोरि जम कारे,
अहिरावन की भुजा उखारे ।
बायें भुजा असुर दल मारे,
दाहिने भुजा संतजन तारे ॥
आरती कीजै हनुमान लला की...

सुर नर मुनि आरती उतारे,
जय जय जय हनुमान उचारे ।
कंचन थार कपूर लौ छाई,
आरती करत अंजना माई ॥
आरती कीजै हनुमान लला की...

जो हनुमान जी की आरती गावे,
बसि बैकुंठ परम पद पावे ॥
आरती कीजै हनुमान लला की...

पवन तनय संकट हरन, मंगल मूरति रूप ।
राम लखन सीता सहित, हृदय बसहु सुर भूप ॥`,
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
    mantra: "जय श्री राम ॥ सीताराम जी की जय ॥",
    content: `आरती कीजे श्री रामलला की,
रघुनंदन सम्पूर्ण कला की ।
आरती कीजे श्री रामलला की ॥

नारायण नर बनकर आये, रघुकुल नंदन राम कहाये ।
कौशल्यासुत राजीव लोचन, दशरथ सुत हरि भवभय मोचन ।
आरती कीजे श्री रामलला की ॥

भरत लखन शत्रघ्न समेता, प्रगटे अवध में कृपानिकेता ।
धनुष बाण दिव्यायुध धारी, जन मन रंजन अवध बिहारी ।
आरती कीजे श्री रामलला की ॥

गुरु वशिष्ठ से विद्या पाये, विश्वामित्र का यज्ञ बचाये ।
तारि अहिल्या मिथिला आये, जनकसुता से ब्याह रचाये ।
आरती कीजे श्री रामलला की ॥

पिता वचन हित वन को धाये, रावण वध कर अवध को आये ।
सिय संग सिंहासन को सजाये, रामराज त्रिभुवन में लाये ।
आरती कीजे श्री रामलला की ॥

जय जय मर्यादा अवतारी, जय जय धनुष बाण के धारी ।
जय सीतापति जय असुरारी, जय रघुनायक अवध बिहारी ।
आरती कीजे श्री रामलला की ॥

राम सिया की आरती पावनि, सकल दोष दुःख ताप नसावनि ।
शिव अज इंद्र संत मन भावनि, पंचरोग त्रय ताप मिटावनि ।
आरती कीजे श्री रामलला की ॥

राम चरण में जो चित लावे, प्रेम भक्ति से गुण यश गावे ।
अक्षय सुख यश वैभव पावे, अंत काल भव से तर जावे ।
आरती कीजे श्री रामलला की,
रघुनंदन सम्पूर्ण कला की ॥

॥ श्री रामलला जी सब पर अपनी कृपा बनाए रखें ॥
॥ सीताराम जी की जय ॥`
  },
  {
    id: 'shayan',
    name: "शयन आरती",
    god: "विष्णु",
    emoji: "🌙",
    color: "#1e3a5f",
    bg: "#f0f4ff",
    accent: "#3b5bdb",
    time: "09:00 PM",
    category: "night",
    mantra: "हरे राम हरे राम ॥",
    content: `शान्ताकारं भुजगशयनं पद्मनाभं सुरेशम् ।
विश्वाधारं गगनसदृशं मेघवर्णं शुभाङ्गम् ।
लक्ष्मीकान्तं कमलनयनं योगिभिर्ध्यानगम्यम् ।
वन्दे विष्णुं भवभयहरं सर्वलोकैकनाथम् ॥`,
    vandana: `कर्पूरगौरं करुणावतारं संसारसारं भुजगेन्द्रहारम् ।
सदावसन्तं हृदयारविन्दे भवं भवानी सहितं नमामि ॥

त्वमेव माता च पिता त्वमेव ।
त्वमेव बन्धुश्च सखा त्वमेव ।
त्वमेव विद्या रविणं त्वमेव ।
त्वमेव सर्वं मम देव देव ॥

गुरुर्ब्रह्मा गुरुर्विष्णुः गुरुदेवो महेश्वरः ।
गुरुः साक्षात्परब्रह्म तस्मै श्रीगुरवे नमः ॥

ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं
भगो देवस्य धीमहि धियो यो नः प्रचोदयात् ॥

हरे राम हरे राम, राम राम हरे हरे ।
हरे कृष्ण हरे कृष्ण, कृष्ण कृष्ण हरे हरे ॥

मंगल भवन अमंगल हारी ।
रहुसु दशरथ अजर बिहारी ॥
राम सिया राम, सिया राम जय जय राम ।`
  }
];

const HANUMAN_CHALISA = {
  id: 'chalisa',
  name: "॥ श्री हनुमान चालीसा ॥",
  content: `दोहा - श्रीगुरु चरन सरोज रज निज मनुमुकुरु सुधारि । बरनउँ रघुबर बिमल जसु जो दायकु फल चारि ॥
बुद्धिहीन तनु जानिके सुमिरौं पवनकुमार । बल बुद्धि बिद्या देहु मोहिं हरहु कलेस बिकार ॥

जय हनुमान ज्ञान गुन सागर । जय कपीस तिहुँ लोक उजागर ॥
राम दूत अतुलित बल धामा । अंजनिपुत्र पवनसुत नामा ॥

महाबीर बिक्रम बजरंगी । कुमति निवार सुमति के संगी ॥
कंचन बरन बिराज सुबेसा । कानन कुंडल कुंचित केसा ॥

हाथ बज्र औ ध्वजा बिराजै । काँधे मूँज जनऊ साजै ॥
संकर सुवन केसरीनंदन । तेज प्रताप महा जग बंदन ॥

विद्यावान गुनी अति चातुर । राम काज करिबे को आतुर ॥
प्रभु चरित्र सुनिबे को रसिया । राम लखन सीता मन बसिया ॥

सूक्ष्म रूप धरि सियहिं दिखावा । बिकट रूप धरि लंक जरावा ॥
भीम रूप धरि असुर सँहारे । रामचंद्र के काज सँवारे ॥

लाय सजीवन लखन जियाये । श्रीरघुबीर हरषि उर लाये ॥
रघुपति कीन्ही बहुत बड़ाई । तुम मम प्रिय भरतहि सम भाई ॥

सहस बदन तुम्हरो जस गावें । अस कहि श्रीपति कंठ लगावैं ॥
सनकादिक ब्रह्मादि मुनीसा । नारद सारद सहित अहीसा ॥

जम कुबेर दिगपाल जहाँते । कबि कोबिद कहि सके कहाँते ॥
तुम उपकार सुग्रीवहिं कीन्हा । राम मिलाय राज पद दीन्हा ॥

तुम्हरो मंत्र बिभीषन माना । लंकेस्वर भए सब जग जाना ॥
जुग सहस्त्र जोजन पर भानू । लील्यो ताहि मधुर फल जानू ॥

प्रभु मुद्रिका मेलि मुख माहीं । जलधि लाँघि गये अचरज नाहीं ॥
दुर्गम काज जगत के जेते । सुगम अनुग्रह तुम्हरे तेते ॥

राम दुआरे तुम रखवारे । होत न आज्ञा बिनु पैसारे ॥
सब सुख लहै तुम्हारी सरना । तुम रच्छक काहू को डरना ॥

आपन तेज सम्हारो आपै । तीनों लोक हाँक तें काँपै ॥
भूत पिसाच निकट नहिं आवै । महाबीर जब नाम सुनावै ॥

नासै रोग हरै सब पीरा । जपत निरंतर हनुमत बीरा ॥
संकट तें हनुमान छुड़ावै । मन क्रम बचन ध्यान जो लावै ॥

सब पर राम तपस्वी राजा । तिन के काज सकल तुम साजा ॥
और मनोरथ जो कोई लावै । सोई अमित जीवन फल पावै ॥

चारों जुग परताप तुम्हारा । है परसिद्ध जगत उजियारा ॥
साधु संत के तुम रखवारे । असुर निकंदन राम दुलारे ॥

अष्ट सिद्धि नौ निधि के दाता । अस बर दीन जानकी माता ॥
राम रसायन तुम्हरे पासा । सदा रहो रघुपति के दासा ॥

तुम्हरे भजन राम को पावै । जनम जनम के दुख बिसरावै ॥
अंत काल रघुबर पुर जाई । जहां जन्म हरिभक्त कहाई ॥

और देवता चित्त न धरई । हनुमत सेई सर्ब सुख करई ॥
संकट कटै मिटै सब पीरा । जो सुमिरै हनुमत बलबीरा ॥

जै जै जै हनुमान गोसांई । कृपा करह गुरु देव की नांई ॥
जो सत बार पाठ कर कोई । छूटहि बंदि महा सुख होई ॥

जो यह पढ़े हनुमान चलीसा । होय सिद्धि साखी गौरीसा ॥
तुलसीदास सदा हरि चेरा । कीजै नाथ हृदय मँह डेरा ॥

दोहा - पवनतनय संकट हरन मंगल मूरति रूप । राम लखन सीता सहित हृदय बसहु सुर भूप ॥`
};

const SLOKAS = [
  "कर्पूरगौरं करुणावतारं संसारसारं भुजगेन्द्रहारम् ।\nसदावसन्तं हृदयारविन्दे भवं भवानी सहितं नमामि ॥",
  "त्वमेव माता च पिता त्वमेव । त्वमेव बन्धुश्च सखा त्वमेव ।\nत्वमेव विद्या रविणं त्वमेव । त्वमेव सर्वं मम देव देव ॥",
  "गुरुर्ब्रह्मा गुरुर्विष्णुः गुरुदेवो महेश्वरः ।\nगुरुः साक्षात्परब्रह्म तस्मै श्रीगुरवे नमः ॥",
  "हरे राम हरे राम, राम राम हरे हरे ।\nहरे कृष्ण हरे कृष्ण, कृष्ण कृष्ण हरे हरे ॥",
  "मंगल भवन अमंगल हारी । रहुसु दशरथ अजर बिहारी ॥\nराम सिया राम, सिया राम जय जय राम ।",
];

export default function AartiSangrah() {
  const [viewType, setViewType] = useState<'weekly' | 'day'>('weekly');
  const [selected, setSelected] = useState<any>(null);
  const [search, setSearch] = useState('');
  const [fontSize, setFontSize] = useState(20);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const currentDayIndex = currentTime.getDay();
  const isTuesday = currentDayIndex === 2;

  const filtered = AARTIES.filter(a => 
    a.name.includes(search) || a.god.includes(search)
  );

  const getShayanTime = (dayIdx: number) => (dayIdx === 1 ? "08:00 PM" : "09:00 PM");

  return (
    <div className="min-h-screen bg-[#fffaf5] pb-20" style={{ fontFamily: "'Noto Serif Devanagari', serif" }}>
      
      {/* 1. Header & Live Indicator */}
      <div className="bg-orange-950 text-white p-8 rounded-b-[4rem] shadow-2xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-orange-600 p-4 rounded-3xl text-white shadow-lg animate-pulse">
              <Radio size={28} />
            </div>
            <div>
              <h1 className="text-3xl font-black italic">श्री शंकर मंदिर संग्रह</h1>
              <p className="text-orange-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                <MapPin size={14} /> Hazuri, Thane (W) • {currentTime.toLocaleTimeString('hi-IN')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/10 p-2 rounded-2xl border border-white/20">
            <span className={`text-sm font-bold px-4 ${viewType === 'day' ? 'text-orange-400' : 'text-gray-400'}`}>Streaming</span>
            <button onClick={() => setViewType(viewType === 'day' ? 'weekly' : 'day')} className="text-orange-500 transition-all active:scale-90">
              {viewType === 'weekly' ? <ToggleRight size={52} /> : <ToggleLeft size={52} />}
            </button>
            <span className={`text-sm font-bold px-4 ${viewType === 'weekly' ? 'text-orange-400' : 'text-gray-400'}`}>Weekly</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-10 space-y-10">
        
        {/* 2. Search Bar */}
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-900/40" size={20} />
          <input 
            type="text" 
            placeholder="आरती या देवता का नाम खोजें..." 
            className="w-full p-4 pl-12 rounded-3xl border-2 border-orange-100 outline-none focus:border-orange-500 transition-all shadow-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* 3. Main Views */}
        <AnimatePresence mode="wait">
          {viewType === 'day' ? (
            <motion.div key="day" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-8">
              {/* Tuesday Special Highlight */}
              {isTuesday && (
                <div 
                  onClick={() => setSelected(SUNDAR_KAND)}
                  className="bg-gradient-to-r from-red-600 to-orange-600 p-8 rounded-[3rem] text-white cursor-pointer shadow-xl hover:scale-[1.02] transition-all flex flex-col md:flex-row justify-between items-center gap-6"
                >
                  <div className="flex items-center gap-6">
                    <div className="bg-white/20 p-5 rounded-3xl"><BookOpen size={40} /></div>
                    <div>
                      <h2 className="text-3xl font-black italic">॥ मंगलवार विशेष: सुन्दरकाण्ड ॥</h2>
                      <p className="opacity-80 font-bold uppercase text-xs tracking-widest">Live Sequence Start</p>
                    </div>
                  </div>
                  <Play size={40} className="fill-white" />
                </div>
              )}

              {/* Day Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map(aarti => (
                  <div 
                    key={aarti.id} 
                    onClick={() => setSelected(aarti)}
                    className="bg-white p-8 rounded-[3rem] border-2 border-orange-50 hover:border-orange-500 transition-all cursor-pointer group shadow-sm"
                  >
                    <div className="text-4xl mb-4">{aarti.emoji}</div>
                    <h3 className="text-xl font-black text-orange-950 mb-2 group-hover:text-orange-600">{aarti.name}</h3>
                    <div className="flex items-center gap-2 text-orange-600 font-mono font-bold">
                      <Clock size={16} /> {aarti.time}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div key="week" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {dayNames.map((day, idx) => (
                <div 
                  key={day} 
                  className={`p-6 rounded-[2.5rem] border-2 text-center transition-all ${idx === currentDayIndex ? 'bg-orange-500 text-white border-orange-600 shadow-xl scale-105' : 'bg-white border-orange-50'}`}
                >
                  <span className="text-[10px] font-black uppercase opacity-60">{day.substring(0, 3)}</span>
                  <p className="text-lg font-black">{day}</p>
                  <div className="mt-4 pt-4 border-t border-white/20">
                    <p className="text-[9px] font-bold uppercase opacity-70">Shayan</p>
                    <p className="text-sm font-black">{getShayanTime(idx)}</p>
                  </div>
                  {idx === 2 && <div className="mt-2 text-[8px] font-black bg-white/20 py-1 rounded-full uppercase">Sundar Kand</div>}
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 4. Reading Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 z-[100] bg-orange-950/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 100 }} 
              animate={{ scale: 1, y: 0 }} 
              className="bg-white w-full max-w-4xl max-h-[90vh] rounded-[4rem] overflow-hidden shadow-2xl relative flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div style={{ background: `linear-gradient(135deg, ${selected.color}, ${selected.accent})` }} className="p-8 text-white text-center relative shrink-0">
                <button onClick={() => setSelected(null)} className="absolute top-6 right-8 p-3 bg-white/20 rounded-full hover:rotate-90 transition-all"><X /></button>
                <div className="text-5xl mb-4">{selected.emoji}</div>
                <h2 className="text-4xl font-black italic">{selected.name}</h2>
                <p className="text-sm opacity-80 mt-2 font-bold uppercase tracking-widest">{selected.mantra}</p>
              </div>

              {/* Font Size Tool */}
              <div className="bg-orange-50 p-4 px-10 flex items-center gap-4 shrink-0">
                <span className="text-xs font-black text-orange-900">अ</span>
                <input type="range" min="16" max="40" value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="flex-1 accent-orange-600" />
                <span className="text-xl font-black text-orange-900">अ</span>
              </div>

              {/* Content Area */}
              <div className="flex-1 overflow-y-auto p-8 md:p-16 text-center bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]">
                <div style={{ fontSize: `${fontSize}px` }} className="text-gray-800 leading-relaxed font-medium whitespace-pre-wrap">
                  {selected.content}
                </div>
                <div className="mt-16 pt-10 border-t border-orange-100">
                  <p className="text-orange-300 font-bold tracking-[1em] text-xl">🙏 ॥ इति ॥ 🙏</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}