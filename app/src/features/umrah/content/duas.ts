import type { Dua } from './types';

// Source: "A Complete Guide to Umrah" (the PDF supplied for the app).
// Transliterations, translations and references follow the guide. The Arabic
// is typed out in standard fully-voweled form (the PDF's embedded Arabic does
// not extract cleanly) - please verify against a mushaf / trusted source.

export const DUAS = {
  intention: {
    title: 'Intention for Umrah',
    arabic: 'لَبَّيْكَ اللَّهُمَّ عُمْرَةً',
    transliteration: "Labbayk Allāhumma 'umrah",
    translation: '"Here I am, O Allah, for Umrah."',
    note: 'Say at the Miqat after making the intention in your heart, facing the qiblah.',
  },
  intentionLong: {
    title: 'Intention (longer form)',
    arabic: 'اللَّهُمَّ إِنِّي أُرِيدُ الْعُمْرَةَ فَيَسِّرْهَا لِي وَتَقَبَّلْهَا مِنِّي',
    transliteration: "Allāhumma innī urīdul-'umrata fa yassirhā lī wa taqabbalhā minnī",
    translation: '"O Allah, I intend Umrah, so make it easy for me and accept it from me."',
  },
  ishtirat: {
    title: 'Conditional intention (Ishtirat)',
    arabic: 'فَإِنْ حَبَسَنِي حَابِسٌ فَمَحِلِّي حَيْثُ حَبَسْتَنِي',
    transliteration: 'Fa in ḥabasanī ḥābisun fa maḥillī ḥaythu ḥabastanī',
    translation:
      '"If something prevents me, then my place of leaving Ihram is wherever You prevent me."',
    source: 'Taught by the Prophet ﷺ to Duba\'ah bint az-Zubayr (Bukhari & Muslim)',
    note: 'For those who fear illness or being prevented. If you say this and are then stopped, you may leave Ihram without a penalty.',
  },
  talbiyah: {
    title: 'The Talbiyah',
    arabic:
      'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ',
    transliteration:
      "Labbayk Allāhumma labbayk, labbayka lā sharīka laka labbayk, innal-ḥamda wan-ni'mata laka wal-mulk, lā sharīka lak",
    translation:
      '"Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Truly all praise, all blessings and all sovereignty belong to You. You have no partner."',
    source: 'Bukhari & Muslim',
    note: 'Recite often from the intention until you begin Tawaf: men aloud, women quietly.',
  },
  enterMasjid: {
    title: 'Entering the Masjid',
    arabic: 'بِسْمِ اللَّهِ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللَّهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    transliteration:
      "Bismillāh, waṣ-ṣalātu was-salāmu 'alā Rasūlillāh. Allāhummaftaḥ lī abwāba raḥmatik",
    translation:
      '"In the name of Allah, and blessings and peace be upon the Messenger of Allah. O Allah, open for me the doors of Your mercy."',
    source: 'Muslim; Ibn Majah',
    note: 'Enter with your right foot.',
  },
  enterMasjidRefuge: {
    title: 'Also reported when entering a masjid',
    arabic: 'أَعُوذُ بِاللَّهِ الْعَظِيمِ، وَبِوَجْهِهِ الْكَرِيمِ، وَسُلْطَانِهِ الْقَدِيمِ، مِنَ الشَّيْطَانِ الرَّجِيمِ',
    transliteration: "A'ūdhu billāhil-'aẓīm, wa bi wajhihil-karīm, wa sulṭānihil-qadīm, minash-shayṭānir-rajīm",
    translation:
      '"I seek refuge in Allah the Almighty, in His noble Face and His eternal authority, from Shaytan the accursed."',
    source: 'Abu Dawud',
  },
  blackStone: {
    title: 'At the Black Stone',
    arabic: 'بِسْمِ اللَّهِ، اللَّهُ أَكْبَرُ',
    transliteration: 'Bismillāhi, Allāhu akbar',
    translation: '"In the name of Allah. Allah is the Greatest."',
    note: 'At the start of every round. In later rounds, "Allāhu akbar" alone is enough.',
  },
  rabbanaAtina: {
    title: 'Between the Yemeni Corner and the Black Stone',
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    transliteration: "Rabbanā ātinā fid-dunyā ḥasanatan wa fil-ākhirati ḥasanatan wa qinā 'adhāban-nār",
    translation:
      '"Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire."',
    source: "Qur'an 2:201; recited here by the Prophet ﷺ (Abu Dawud)",
  },
  glorification: {
    title: 'Glorification',
    arabic: 'سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَٰهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    transliteration:
      'Subḥānallāh, wal-ḥamdu lillāh, wa lā ilāha illallāh, wallāhu akbar, wa lā ḥawla wa lā quwwata illā billāh',
    translation:
      '"Glory be to Allah, all praise is for Allah, there is no god but Allah, Allah is the Greatest, and there is no power or strength except through Allah."',
  },
  forgiveness: {
    title: 'Seeking forgiveness',
    arabic: 'رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',
    transliteration: 'Rabbanā ẓalamnā anfusanā wa in lam taghfir lanā wa tarḥamnā lanakūnanna minal-khāsirīn',
    translation:
      '"Our Lord, we have wronged ourselves. If You do not forgive us and have mercy on us, we will surely be among the losers."',
    source: "Qur'an 7:23",
  },
  acceptance: {
    title: 'For acceptance',
    arabic: 'رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ',
    transliteration: "Rabbanā taqabbal minnā innaka antas-samī'ul-'alīm",
    translation: '"Our Lord, accept this from us. You are the All-Hearing, the All-Knowing."',
    source: "Qur'an 2:127",
    note: 'The du\'a of Ibrahim and Isma\'il (peace be upon them) as they raised the foundations of this very House.',
  },
  maqamIbrahim: {
    title: 'Walking to Maqam Ibrahim',
    arabic: 'وَاتَّخِذُوا مِنْ مَقَامِ إِبْرَاهِيمَ مُصَلًّى',
    transliteration: 'Wattakhidhū min maqāmi Ibrāhīma muṣallā',
    translation: '"And take the station of Ibrahim as a place of prayer."',
    source: "Qur'an 2:125",
  },
  zamzam: {
    title: 'When drinking Zamzam',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا وَاسِعًا، وَشِفَاءً مِنْ كُلِّ دَاءٍ',
    transliteration: "Allāhumma innī as'aluka 'ilman nāfi'an, wa rizqan wāsi'an, wa shifā'an min kulli dā'",
    translation: '"O Allah, I ask You for beneficial knowledge, abundant provision, and a cure for every illness."',
    source: "Reported from Ibn 'Abbas (ad-Daraqutni)",
    note: 'Drink your fill facing the qiblah. You may ask for anything good.',
  },
  safa: {
    title: 'Approaching Safa (first time only)',
    arabic: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ، أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ',
    transliteration: "Innaṣ-Ṣafā wal-Marwata min sha'ā'irillāh. Abda'u bimā bada'allāhu bih",
    translation:
      '"Indeed, Safa and Marwah are among the symbols of Allah." (Qur\'an 2:158) "I begin with what Allah began with."',
    source: "Muslim, from the description of the Prophet's ﷺ Hajj by Jabir",
  },
  safaDhikr: {
    title: 'Dhikr on Safa and Marwah',
    arabic:
      'اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ',
    transliteration:
      "Allāhu akbar, Allāhu akbar, Allāhu akbar. Lā ilāha illallāhu waḥdahu lā sharīka lah, lahul-mulku wa lahul-ḥamd, wa huwa 'alā kulli shay'in qadīr. Lā ilāha illallāhu waḥdah, anjaza wa'dah, wa naṣara 'abdah, wa hazamal-aḥzāba waḥdah",
    translation:
      '"Allah is the Greatest (×3). There is no god but Allah alone, without partner. His is the dominion and His is the praise, and He has power over all things. There is no god but Allah alone. He fulfilled His promise, gave victory to His servant, and alone defeated the confederates."',
    source: 'Muslim',
    note: 'Face the Ka\'bah and raise your hands as in du\'a. Repeat the dhikr and your own du\'a three times.',
  },
  greenLights: {
    title: 'Between the green lights',
    arabic: 'رَبِّ اغْفِرْ وَارْحَمْ، إِنَّكَ أَنْتَ الْأَعَزُّ الْأَكْرَمُ',
    transliteration: "Rabbighfir warḥam, innaka antal-a'azzul-akram",
    translation: '"My Lord, forgive and have mercy. You are the Most Mighty, the Most Generous."',
    source: "Reported from Ibn Mas'ud and Ibn 'Umar (Ibn Abi Shaybah)",
  },
  afterCompleting: {
    title: 'After completing',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ',
    transliteration: "Al-ḥamdu lillāhil-ladhī bi ni'matihi tatimmuṣ-ṣāliḥāt",
    translation: '"All praise is for Allah, by whose favour good deeds are completed."',
    source: 'Ibn Majah, al-Hakim',
  },
  travel: {
    title: "Travel du'a, when setting off",
    arabic:
      'اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَىٰ رَبِّنَا لَمُنْقَلِبُونَ، اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَٰذَا الْبِرَّ وَالتَّقْوَىٰ، وَمِنَ الْعَمَلِ مَا تَرْضَىٰ',
    transliteration:
      "Allāhu akbar (×3). Subḥānalladhī sakhkhara lanā hādhā wa mā kunnā lahu muqrinīn, wa innā ilā Rabbinā lamunqalibūn. Allāhumma innā nas'aluka fī safarinā hādhal-birra wat-taqwā, wa minal-'amali mā tarḍā",
    translation:
      '"Glory be to the One who has subjected this to us, and we could never have done so ourselves, and to our Lord we will surely return. O Allah, we ask You on this journey for righteousness and piety, and deeds that please You."',
    source: 'Muslim',
  },
  pardon: {
    title: 'For pardon',
    arabic: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
    transliteration: "Allāhumma innaka 'afuwwun tuḥibbul-'afwa fa'fu 'annī",
    translation: '"O Allah, You are the Pardoner and You love to pardon, so pardon me."',
    source: 'Tirmidhi',
  },
  steadfastness: {
    title: 'For steadfastness',
    arabic: 'يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَىٰ دِينِكَ',
    transliteration: "Yā muqallibal-qulūb, thabbit qalbī 'alā dīnik",
    translation: '"O Turner of hearts, keep my heart firm upon Your religion."',
    source: 'Tirmidhi',
  },
  parentsBelievers: {
    title: 'For parents and believers',
    arabic: 'رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ',
    transliteration: "Rabbanaghfir lī wa li wālidayya wa lil-mu'minīna yawma yaqūmul-ḥisāb",
    translation: '"Our Lord, forgive me, my parents and the believers on the Day the reckoning is established."',
    source: "Qur'an 14:41",
  },
  mercyParents: {
    title: 'For mercy on parents',
    arabic: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    transliteration: 'Rabbir-ḥamhumā kamā rabbayānī ṣaghīrā',
    translation: '"My Lord, have mercy on them as they raised me when I was small."',
    source: "Qur'an 17:24",
  },
  guidance: {
    title: 'For guidance and a good end',
    arabic: 'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً ۚ إِنَّكَ أَنْتَ الْوَهَّابُ',
    transliteration:
      "Rabbanā lā tuzigh qulūbanā ba'da idh hadaytanā wa hab lanā min ladunka raḥmah, innaka antal-Wahhāb",
    translation:
      '"Our Lord, do not let our hearts deviate after You have guided us, and grant us mercy from Yourself. You are the Bestower."',
    source: "Qur'an 3:8",
  },
  family: {
    title: 'For family',
    arabic: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',
    transliteration: "Rabbanā hab lanā min azwājinā wa dhurriyyātinā qurrata a'yunin waj'alnā lil-muttaqīna imāmā",
    translation:
      '"Our Lord, grant us from our spouses and children the coolness of our eyes, and make us leaders of the righteous."',
    source: "Qur'an 25:74",
  },
  paradise: {
    title: 'Asking for Paradise',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ وَأَعُوذُ بِكَ مِنَ النَّارِ',
    transliteration: "Allāhumma innī as'alukal-jannata wa a'ūdhu bika minan-nār",
    translation: '"O Allah, I ask You for Paradise and I seek refuge in You from the Fire."',
    source: 'Abu Dawud',
  },
  knowledge: {
    title: 'For knowledge',
    arabic: 'رَبِّ زِدْنِي عِلْمًا',
    transliteration: "Rabbi zidnī 'ilmā",
    translation: '"My Lord, increase me in knowledge."',
    source: "Qur'an 20:114",
  },
  leaveMasjid: {
    title: 'Leaving the Masjid',
    arabic: 'بِسْمِ اللَّهِ، وَالصَّلَاةُ وَالسَّلَامُ عَلَىٰ رَسُولِ اللَّهِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
    transliteration:
      "Bismillāh, waṣ-ṣalātu was-salāmu 'alā Rasūlillāh. Allāhumma innī as'aluka min faḍlik",
    translation:
      '"In the name of Allah, and blessings and peace be upon the Messenger of Allah. O Allah, I ask You from Your bounty."',
    source: 'Muslim; Ibn Majah',
    note: 'Leave with your left foot first.',
  },
  salawat: {
    title: 'Salawat',
    arabic:
      'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ',
    transliteration:
      "Allāhumma ṣalli 'alā Muḥammadin wa 'alā āli Muḥammad, kamā ṣallayta 'alā Ibrāhīma wa 'alā āli Ibrāhīm, innaka Ḥamīdun Majīd",
    translation:
      '"O Allah, send blessings upon Muhammad and the family of Muhammad, as You sent blessings upon Ibrahim and the family of Ibrahim. You are Praiseworthy, Glorious."',
    source: 'Bukhari',
    note: 'Send often, especially in Madinah.',
  },
  greetProphet: {
    title: 'Greeting the Prophet ﷺ',
    arabic: 'السَّلَامُ عَلَيْكَ يَا رَسُولَ اللَّهِ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ',
    transliteration: "As-salāmu 'alayka yā Rasūlallāhi wa raḥmatullāhi wa barakātuh",
    translation: '"Peace be upon you, O Messenger of Allah, and the mercy of Allah and His blessings."',
  },
  greetCompanions: {
    title: "Greeting Abu Bakr and 'Umar",
    arabic: 'السَّلَامُ عَلَيْكَ يَا أَبَا بَكْرٍ · السَّلَامُ عَلَيْكَ يَا عُمَرُ',
    transliteration: "As-salāmu 'alayka yā Abā Bakr · As-salāmu 'alayka yā 'Umar",
    translation: '"Peace be upon you, O Abu Bakr." · "Peace be upon you, O \'Umar."',
    note: 'May Allah be pleased with them.',
  },
  graves: {
    title: "When visiting graves (al-Baqi', Uhud)",
    arabic:
      'السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ بِكُمْ لَاحِقُونَ، نَسْأَلُ اللَّهَ لَنَا وَلَكُمُ الْعَافِيَةَ',
    transliteration:
      "As-salāmu 'alaykum ahlad-diyāri minal-mu'minīna wal-muslimīn, wa innā in shā' Allāhu bikum lāḥiqūn, nas'alullāha lanā wa lakumul-'āfiyah",
    translation:
      '"Peace be upon you, O inhabitants of these dwellings, believers and Muslims. We will, if Allah wills, join you. We ask Allah for well-being for us and for you."',
    source: 'Muslim',
  },
} satisfies Record<string, Dua>;

/** Order and grouping for the "All du'as" screen. */
export const DUA_GROUPS: { title: string; ids: (keyof typeof DUAS)[] }[] = [
  { title: 'Ihram', ids: ['intention', 'intentionLong', 'ishtirat', 'talbiyah'] },
  { title: 'Masjid al-Haram', ids: ['enterMasjid', 'enterMasjidRefuge', 'leaveMasjid'] },
  { title: 'Tawaf', ids: ['blackStone', 'rabbanaAtina', 'glorification', 'forgiveness', 'acceptance'] },
  { title: 'Prayer & Zamzam', ids: ['maqamIbrahim', 'zamzam'] },
  { title: "Sa'i", ids: ['safa', 'safaDhikr', 'greenLights'] },
  { title: 'Completing Umrah', ids: ['afterCompleting'] },
  {
    title: 'For the whole journey',
    ids: ['travel', 'pardon', 'steadfastness', 'parentsBelievers', 'mercyParents', 'guidance', 'family', 'paradise', 'knowledge', 'salawat'],
  },
  { title: 'Madinah', ids: ['greetProphet', 'greetCompanions', 'graves'] },
];
