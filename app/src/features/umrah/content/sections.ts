import type { Section, SectionGroup } from './types';

// All chapters of "A Complete Guide to Umrah", structured for the app.

export const SECTIONS: Section[] = [
  {
    id: 'understanding',
    number: 1,
    title: 'Understanding Umrah',
    subtitle: 'Virtue, pillars and the rites at a glance',
    icon: 'book-open-variant',
    group: 'prepare',
    blocks: [
      {
        type: 'p',
        text: 'Umrah (عمرة) means "to visit". In Islam it is a pilgrimage to the Sacred House, the Ka\'bah in Makkah, performed in a state of Ihram. It is often called the "lesser pilgrimage".',
      },
      { type: 'h', text: 'Its virtue' },
      {
        type: 'callout',
        tone: 'note',
        text: 'The Prophet ﷺ said: "One Umrah to the next is an expiation for what is between them, and an accepted Hajj has no reward except Paradise." (Bukhari & Muslim) He also said that an Umrah performed in Ramadan equals a Hajj in reward (Bukhari & Muslim).',
      },
      { type: 'h', text: 'Umrah and Hajj compared' },
      {
        type: 'compare',
        headers: ['Umrah', 'Hajj'],
        rows: [
          { label: 'When', a: 'Any time of the year', b: 'Only 8–13 Dhul Hijjah' },
          {
            label: 'Status',
            a: "Strongly recommended (Sunnah mu'akkadah). Some scholars (Shafi'i, Hanbali) hold it obligatory once in a lifetime.",
            b: 'Obligatory once in a lifetime for those able (the 5th pillar of Islam)',
          },
          { label: 'Duration', a: 'About 3–6 hours', b: 'About 5–6 days' },
          { label: 'Places', a: 'Masjid al-Haram only (Ka\'bah, Safa and Marwah)', b: 'Also Mina, Arafah, Muzdalifah' },
        ],
      },
      { type: 'h', text: 'The rites at a glance' },
      {
        type: 'steps',
        items: [
          'Ihram: intention at the Miqat',
          "Tawaf: 7 circuits of the Ka'bah",
          "2 Rak'ahs, then Zamzam",
          "Sa'i: 7 laps, Safa to Marwah",
          'Halq / Taqsir: shave or trim',
        ],
      },
      { type: 'h', text: 'Pillars and obligations' },
      {
        type: 'bullets',
        items: [
          "Pillars (Arkan): Ihram (the intention), Tawaf, and Sa'i. If one of these is missing, the Umrah is not complete. Hanafis count Ihram as a condition and treat Sa'i as wajib.",
          "Obligations (Wajibat): entering Ihram from the Miqat, and shaving or trimming the hair. (Shafi'is count shaving/trimming as a pillar.) Missing an obligation usually requires a dam, the sacrifice of a sheep in the Haram.",
          "Sunnahs: ghusl, the Talbiyah, Idtiba and Raml, the two rak'ahs, Zamzam, and the du'as. These bring reward, but no penalty if you miss them.",
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'A note on schools of thought',
        text: "This guide follows the widely agreed practice. Where the Hanafi, Maliki, Shafi'i and Hanbali schools differ in an important way, the difference is mentioned. Follow the scholar or group leader you trust for your own madhab.",
      },
    ],
  },
  {
    id: 'before-travel',
    number: 2,
    title: 'Before You Travel',
    subtitle: 'Spiritual and practical preparation, packing',
    icon: 'bag-suitcase-outline',
    group: 'prepare',
    blocks: [
      { type: 'h', text: 'Spiritual preparation' },
      {
        type: 'bullets',
        items: [
          'Purify your intention. Go for the sake of Allah alone, not for photos, status or tourism.',
          'Repent sincerely, pay or arrange your debts, return anything you owe, and seek forgiveness from people you have wronged.',
          'Use halal money for the journey, and leave enough provision for your dependents.',
          "Learn the rites and du'as before you go. You will be tired and in crowds, so a clear understanding helps a lot.",
          "Make a list of du'as and of people who asked you to pray for them.",
          'Ask family and friends for forgiveness, and say goodbye.',
        ],
      },
      { type: 'h', text: 'Practical preparation' },
      {
        type: 'bullets',
        items: [
          "Visa and permits: check the current Saudi visa options (Umrah or tourist visa). Umrah slots, and visits to the Rawdah in Madinah, are currently arranged through Saudi Arabia's official Nusuk app. Rules change often, so confirm them with your agent or the official website before you travel.",
          'Vaccinations: Saudi Arabia requires the meningococcal (ACWY) vaccine for pilgrims, and other vaccines may be required or advised. Check current requirements with your doctor or travel clinic.',
          'Women under 45 traditionally travel with a mahram. Current Saudi rules allow women to travel in groups, but many scholars still require a mahram. Ask your scholar.',
          'Carry copies of your passport, visa, hotel booking and insurance. Write your hotel address in Arabic on a card.',
          "Walk regularly in the weeks before you go. One Tawaf and Sa'i together can be 6–8 km, more on busy days.",
        ],
      },
      { type: 'h', text: 'What to pack' },
      {
        type: 'checklist',
        id: 'pack-men',
        title: 'Men',
        items: [
          "2–3 sets of Ihram sheets (izar and rida')",
          'Ihram belt or money pouch',
          'Sandals that leave the ankle and top of the foot exposed',
          'Safety pins (optional)',
          'Unscented soap, shampoo and deodorant',
          'Anti-chafing cream (unscented)',
        ],
      },
      {
        type: 'checklist',
        id: 'pack-women',
        title: 'Women',
        items: [
          'Loose, modest, non-transparent clothing (any colour; plain is better)',
          'Comfortable hijab / khimar',
          'Comfortable closed shoes or sandals',
          'Small scissors for trimming hair',
          'Unscented toiletries',
          'Sanitary items',
        ],
      },
      {
        type: 'checklist',
        id: 'pack-everyone',
        title: 'Everyone',
        items: [
          'Passport, visa, tickets, insurance',
          "Small prayer mat and pocket Qur'an",
          "This guide or your du'a list",
          'Tasbih / counter for rounds',
          'Refillable water bottle (for Zamzam)',
          'Small shoe bag for the Haram',
          'Personal medicines and prescriptions',
          'Phone, power bank, local SIM / roaming',
          'Umbrella and sunscreen (unscented)',
          'Comfortable walking shoes for later days',
        ],
      },
    ],
  },
  {
    id: 'miqat',
    number: 3,
    title: 'The Miqat',
    subtitle: 'Where Ihram begins, and what to do on a flight',
    icon: 'map-marker-radius',
    group: 'prepare',
    blocks: [
      {
        type: 'p',
        text: 'The Miqat is a fixed boundary that a pilgrim heading for Umrah or Hajj must not cross without being in Ihram. The Prophet ﷺ set the following points:',
      },
      {
        type: 'table',
        rows: [
          { label: 'Dhul Hulayfah', value: 'Abyar Ali, Madinah · for Madinah and those travelling via it · 420 km to Makkah' },
          { label: 'Al-Juhfah', value: 'Near Rabigh · for Syria, Egypt, North Africa, Europe · 185 km' },
          { label: 'Qarn al-Manazil', value: "As-Sayl al-Kabir · for Najd, Riyadh, Ta'if, Gulf · 80 km" },
          { label: 'Yalamlam', value: "As-Sa'diyyah · for Yemen, and South Asia by sea and air · 100 km" },
          { label: "Dhat 'Irq", value: 'Adh-Dharibah · for Iraq and beyond · 100 km' },
        ],
      },
      { type: 'h', text: 'If you are flying (e.g. from India)' },
      {
        type: 'bullets',
        items: [
          'Flying straight to Jeddah: the plane crosses the Miqat (usually near Yalamlam or Qarn al-Manazil) before landing. Jeddah is inside the Miqat, so you must be in Ihram on the plane.',
          "Take your bath and change into the Ihram clothes at home, at the airport, or on the plane before the Miqat. Don't make the intention yet.",
          "Most airlines announce the Miqat about 15–30 minutes ahead. When they do, make your intention and start the Talbiyah. If you're unsure of the timing, make the intention a little early. That is better than crossing the Miqat without Ihram.",
          'Flying to Madinah first: do not wear Ihram on the flight. Enter Ihram later at Dhul Hulayfah (Masjid Dhul Hulayfah / Abyar Ali) when you travel from Madinah to Makkah.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Crossing the Miqat without Ihram',
        text: 'If you intend Umrah and pass the Miqat without Ihram, go back to a Miqat and enter Ihram there. If you enter Ihram past the Miqat instead, most scholars require a dam (sacrifice).',
      },
      {
        type: 'callout',
        tone: 'note',
        title: 'Already in Makkah?',
        text: "Residents of Makkah, and visitors already there who want another Umrah, must go out to the Hill (the area outside the Haram boundary) to enter Ihram. The usual place is Masjid 'A'ishah at at-Tan'im, as the Prophet ﷺ instructed 'A'ishah (may Allah be pleased with her). Al-Ji'ranah is another option.",
      },
    ],
  },
  {
    id: 'ihram',
    number: 4,
    title: 'Ihram',
    subtitle: 'Preparation, intention, Talbiyah and the rules',
    icon: 'tshirt-crew-outline',
    group: 'rites',
    rite: 1,
    blocks: [
      {
        type: 'p',
        text: 'Ihram is the sacred state a pilgrim enters by making the intention for Umrah. The white garments are its outward sign. Its essence is the intention together with the Talbiyah.',
      },
      { type: 'h', text: 'A. Preparation (sunnah, before the intention)' },
      {
        type: 'steps',
        items: [
          'Clip your nails, trim your moustache, and remove underarm and pubic hair.',
          'Take a full bath (ghusl). Women on their period or with post-natal bleeding also take this ghusl, for cleanliness.',
          'Men may put perfume on the body (head and beard), but not on the Ihram clothes. Women do not apply scent.',
          "Put on the Ihram clothes. Men: two clean, unstitched sheets, preferably white. The izar wraps around the waist and the rida' covers the shoulders. Wear sandals that leave the ankle bone exposed. Leave the head uncovered. Women: ordinary modest Islamic clothing in any colour, covering everything except the face and hands. No niqab and no gloves. If non-mahram men are near, a woman may let a cloth hang down in front of her face.",
          "Pray two rak'ahs of sunnah if it isn't a disliked time. You can also enter Ihram after an obligatory prayer. (Some scholars hold that Ihram has no special prayer of its own.)",
        ],
      },
      { type: 'h', text: 'B. The intention (niyyah), made at the Miqat' },
      {
        type: 'p',
        text: 'Face the qiblah and make the intention in your heart to perform Umrah. It is sunnah to say it aloud:',
      },
      { type: 'dua', id: 'intention' },
      { type: 'dua', id: 'intentionLong' },
      { type: 'dua', id: 'ishtirat' },
      { type: 'h', text: 'C. The Talbiyah' },
      {
        type: 'p',
        text: 'Once the intention is made, you are in Ihram. Recite the Talbiyah often: men aloud, women quietly. Continue until you begin Tawaf.',
      },
      { type: 'dua', id: 'talbiyah' },
      { type: 'h', text: 'Rules of Ihram: forbidden' },
      {
        type: 'p',
        text: 'From the moment of intention until you finish shaving or trimming, these are forbidden:',
      },
      {
        type: 'table',
        rows: [
          { label: 'Removing hair', value: 'Cutting, shaving or plucking hair from any part of the body' },
          { label: 'Cutting nails', value: 'Fingernails or toenails (a broken nail may be removed)' },
          { label: 'Perfume', value: 'On the body, clothes, food or drink. This includes scented soap, shampoo, wipes and lotions.' },
          {
            label: 'Marital relations',
            value: "Intercourse invalidates the Umrah if it happens before Tawaf and Sa'i are complete. Kissing or touching with desire is also forbidden.",
          },
          { label: 'Marriage contract', value: 'Getting married, conducting a nikah, or proposing' },
          { label: 'Hunting', value: 'Killing or chasing land animals; also cutting trees or plants within the Haram' },
          { label: 'Men: stitched clothing', value: "Clothes tailored to the body's shape: shirts, trousers, underwear, socks, shoes covering the ankle" },
          { label: 'Men: covering the head', value: 'Caps, turbans, hoods, or anything in direct contact with the head' },
          { label: 'Women: niqab and gloves', value: 'Do not cover the face with a fitted covering or wear gloves' },
        ],
      },
      { type: 'h', text: 'Permitted in Ihram' },
      {
        type: 'bullets',
        items: [
          'Bathing and showering with unscented soap',
          'Changing or washing your Ihram sheets',
          'Wearing a belt, watch, glasses, ring, hearing aid',
          'Using an umbrella or sitting in shade or a vehicle',
          'Brushing teeth with unscented toothpaste (some scholars prefer a miswak only)',
          'Killing harmful creatures (scorpions, snakes, rats)',
          'Taking medicine and injections; using unscented creams',
          'Covering yourself with a blanket while sleeping (men must keep the head uncovered)',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'If you make a mistake',
        text: 'Out of forgetfulness or ignorance (for example, covering your head while asleep): stop as soon as you realise. According to many scholars there is no penalty. Deliberately doing a forbidden act (cutting hair, using perfume) requires fidyah: a choice between fasting 3 days, feeding 6 poor people, or sacrificing a sheep. Serious violations such as intercourse have heavier rulings. In all cases, ask a qualified scholar.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Manners of Ihram',
        text: 'Allah says: "…there is to be no sexual relations, no disobedience and no disputing during Hajj" (Qur\'an 2:197), and the same applies to Umrah. Be patient in the crowds, avoid arguing and backbiting, lower your gaze, and fill your time with Talbiyah, dhikr and du\'a.',
      },
    ],
  },
  {
    id: 'entering-haram',
    number: 5,
    title: 'Entering Masjid al-Haram',
    subtitle: "Arriving in Makkah and your first sight of the Ka'bah",
    icon: 'mosque',
    group: 'rites',
    blocks: [
      {
        type: 'bullets',
        items: [
          'When you arrive in Makkah, it is good to rest briefly, put your luggage at the hotel, and take a bath if you can before going to the Haram.',
          'Keep reciting the Talbiyah on the way.',
          "Enter the Masjid with your right foot and recite the du'a for entering a mosque. Many pilgrims enter through Bab as-Salam or King Abdul Aziz Gate, but any gate is fine.",
          'Put your shoes in a bag and note your gate number. The Haram is huge, and the gate number is how you will find your group again.',
        ],
      },
      { type: 'dua', id: 'enterMasjid' },
      { type: 'dua', id: 'enterMasjidRefuge' },
      { type: 'h', text: "Your first sight of the Ka'bah" },
      {
        type: 'p',
        text: "This is a moment many pilgrims never forget. Keep your gaze lowered as you walk in, then look up at the Ka'bah. Raise your hands, praise Allah, and make whatever du'a is in your heart. No authentic fixed du'a exists for this moment, so ask Allah sincerely for the good of this life and the next.",
      },
      {
        type: 'callout',
        tone: 'tip',
        text: "Before you set off, write down your most important du'as (forgiveness, parents, family, health, guidance, Jannah) so you remember them even when you are overwhelmed.",
      },
    ],
  },
  {
    id: 'tawaf',
    number: 6,
    title: 'Tawaf',
    subtitle: "Seven circuits of the Ka'bah",
    icon: 'rotate-left',
    group: 'rites',
    rite: 2,
    blocks: [
      {
        type: 'p',
        text: "Tawaf is walking around the Ka'bah seven times, counter-clockwise. It is a pillar of Umrah. The Prophet ﷺ described it as being like prayer, except that speaking is allowed.",
      },
      { type: 'tracker', kind: 'tawaf' },
      { type: 'mataf' },
      { type: 'h', text: 'Conditions of a valid Tawaf' },
      {
        type: 'bullets',
        items: [
          'Ritual purity (wudu) and being free from major impurity. (The majority hold this as a condition; Hanafis hold it as wajib.)',
          "Covering the 'awrah, as in prayer.",
          'Seven complete rounds, each beginning and ending at the Black Stone.',
          "Keep the Ka'bah on your left throughout.",
          "Walk outside the Hijr Isma'il (the semi-circular wall). It is part of the Ka'bah.",
          'Tawaf must be inside the Masjid; the ground floor, upper floors or roof are all fine.',
          'Keep the rounds continuous, except for short breaks such as a congregational prayer.',
        ],
      },
      { type: 'h', text: 'How to perform Tawaf' },
      {
        type: 'steps',
        items: [
          'Stop the Talbiyah when you begin Tawaf.',
          "Idtiba' (men only): pass the upper sheet under your right armpit and over your left shoulder, leaving the right shoulder bare. Do this only during this Tawaf.",
          'Go to the corner of the Black Stone (Hajar al-Aswad). A green light on the wall of the Masjid marks the line opposite it.',
          'Face the Black Stone. If you can reach it without harming anyone, kiss it or touch it with your right hand. If not (which is most of the time), raise your right hand toward it (istilam) from where you are and say the du\'a below.',
        ],
      },
      { type: 'dua', id: 'blackStone' },
      {
        type: 'steps',
        items: [
          "Begin walking with the Ka'bah on your left. Raml (men only): in the first three rounds, walk briskly with short steps and the shoulders moving, if the crowd allows. Walk normally in rounds 4–7.",
          'During each round, make any du\'a, dhikr or Qur\'an recitation, in any language. No specific du\'a is required for each round. The printed "round 1, round 2" du\'as in some booklets are not from the Sunnah.',
          "At the Yemeni Corner (Rukn al-Yamani, the corner before the Black Stone), touch it with your right hand if easy. Do not kiss it, and if you can't touch it, pass by without gesturing.",
          'Between the Yemeni Corner and the Black Stone, recite the du\'a below.',
        ],
      },
      { type: 'dua', id: 'rabbanaAtina' },
      {
        type: 'steps',
        items: [
          'Reaching the Black Stone line again completes one round. Point toward it, say "Allāhu akbar", and begin the next. Complete seven rounds, ending at the Black Stone.',
          'After the 7th round, men cover the right shoulder again.',
        ],
      },
      { type: 'h', text: "Suggested dhikr and du'as during Tawaf" },
      { type: 'p', text: "Any du'a is fine, including your own words. These are good to use:" },
      { type: 'dua', id: 'glorification' },
      { type: 'dua', id: 'forgiveness' },
      { type: 'dua', id: 'acceptance' },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Practical tips for Tawaf',
        text: 'The ground floor (mataf) is closest but most crowded. The upper floors are longer per round but calmer, and better for the elderly and families. Stay with your group, choose a meeting point in advance, and keep an eye on children. The Prophet ﷺ urged gentleness, and pushing to reach the Black Stone is not worth harming anyone.',
      },
    ],
  },
  {
    id: 'prayer-zamzam',
    number: 7,
    title: "Two Rak'ahs & Zamzam",
    subtitle: 'Prayer at Maqam Ibrahim, Zamzam, the Multazam',
    icon: 'water',
    group: 'rites',
    rite: 3,
    blocks: [
      { type: 'h', text: "Two rak'ahs of Tawaf" },
      { type: 'p', text: 'After Tawaf, go toward Maqam Ibrahim (the station of Ibrahim, the golden glass enclosure), reciting:' },
      { type: 'dua', id: 'maqamIbrahim' },
      {
        type: 'bullets',
        items: [
          "Pray two short rak'ahs behind the Maqam if there's space. If it's crowded, anywhere in the Masjid is fine, and don't block the people doing Tawaf.",
          "Sunnah: in the 1st rak'ah recite Surah al-Kafirun (109), and in the 2nd Surah al-Ikhlas (112), after al-Fatihah.",
          "Avoid the disliked times for voluntary prayer if possible. Many scholars allow these two rak'ahs at any time.",
        ],
      },
      { type: 'h', text: 'Drinking Zamzam' },
      {
        type: 'p',
        text: 'Then drink Zamzam water, available from coolers throughout the Masjid. It is sunnah to drink your fill, facing the qiblah, and to make du\'a. The Prophet ﷺ said: "The water of Zamzam is for whatever it is drunk for." (Ibn Majah, Ahmad)',
      },
      { type: 'dua', id: 'zamzam' },
      { type: 'callout', tone: 'tip', text: "It is also sunnah, if easy, to go back and touch the Black Stone before heading to Safa." },
      { type: 'h', text: 'The Multazam (optional)' },
      {
        type: 'p',
        text: "The Multazam is the part of the Ka'bah's wall between the Black Stone and the door. Some Companions pressed their chests, cheeks and arms against it and made du'a. This is optional. It is usually extremely crowded, so do it only if you can without hurting anyone.",
      },
    ],
  },
  {
    id: 'sai',
    number: 8,
    title: "Sa'i",
    subtitle: 'Seven laps between Safa and Marwah',
    icon: 'map-marker-path',
    group: 'rites',
    rite: 4,
    blocks: [
      {
        type: 'p',
        text: "Sa'i commemorates Hajar (may Allah be pleased with her), who ran between these two hills searching for water for her baby Isma'il until Allah brought forth Zamzam. It consists of seven laps, beginning at Safa and ending at Marwah.",
      },
      { type: 'tracker', kind: 'sai' },
      { type: 'h', text: 'Conditions' },
      {
        type: 'bullets',
        items: [
          'It must come after a valid Tawaf.',
          'Seven complete laps: Safa → Marwah = 1, Marwah → Safa = 2, and so on. You finish at Marwah.',
          "Wudu is recommended but not required. A woman whose period starts after Tawaf may still do Sa'i.",
          'Wheelchairs and electric carts are available, and the upper floors are less crowded.',
        ],
      },
      { type: 'h', text: "How to perform Sa'i" },
      { type: 'steps', items: ['As you approach Safa, recite (only at the start of the first lap):'] },
      { type: 'dua', id: 'safa' },
      {
        type: 'steps',
        items: [
          "Climb Safa until you can see the Ka'bah, if possible. Face the Ka'bah and raise your hands as in du'a (not as in takbir for prayer).",
          'Say "Allāhu akbar" three times, then the dhikr below. Make your own du\'a. Repeat the dhikr and du\'a three times.',
        ],
      },
      { type: 'dua', id: 'safaDhikr' },
      {
        type: 'steps',
        items: [
          "Walk toward Marwah, making any dhikr or du'a.",
          'Men run or jog moderately between the two green lights (marking the valley where Hajar ran). Women walk normally throughout. Many of the salaf recited the following between the green markers:',
        ],
      },
      { type: 'dua', id: 'greenLights' },
      {
        type: 'steps',
        items: [
          "At Marwah, face the Ka'bah and do exactly as on Safa: takbir, the dhikr, and du'a three times. That completes lap 1.",
          'Return to Safa (lap 2), repeating the same, and continue until you finish the 7th lap at Marwah.',
        ],
      },
    ],
  },
  {
    id: 'halq',
    number: 9,
    title: 'Halq or Taqsir',
    subtitle: 'Shaving or trimming: leaving Ihram',
    icon: 'content-cut',
    group: 'rites',
    rite: 5,
    blocks: [
      { type: 'p', text: 'After Sa\'i, you cut your hair. This is the act that releases you from Ihram.' },
      { type: 'h', text: 'Men' },
      {
        type: 'bullets',
        items: [
          'Halq (shaving the whole head) is better. The Prophet ﷺ prayed three times for mercy on those who shave, and once for those who trim (Bukhari & Muslim).',
          "Taqsir (trimming) is also valid. Shorten the hair from all over the head, not just a few strands. (Hanafis require at least a quarter of the head; Shafi'is consider three hairs the minimum, but trimming the whole head is the Sunnah and the safest choice.)",
          "Barbers are plentiful near Marwah. If you will do Hajj soon after this Umrah (Tamattu'), trimming may be better, so you have hair left to shave for Hajj.",
        ],
      },
      { type: 'h', text: 'Women' },
      {
        type: 'bullets',
        items: [
          "Women do not shave. Gather all the hair (or each braid) and cut about a fingertip's length (≈ 2–3 cm) from the ends.",
          "Do this privately, at the hotel or in a women's area, or have a mahram or another woman do it.",
          'Bring your own small scissors.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'You have completed your Umrah',
        text: "All Ihram restrictions are now lifted. You may wear normal clothes, use perfume, and so on. Thank Allah for allowing you to complete it, and keep making du'a for acceptance:",
      },
      { type: 'dua', id: 'afterCompleting' },
      {
        type: 'callout',
        tone: 'note',
        title: 'Hanafi note',
        text: 'Hanafis hold that shaving or trimming must be done within the Haram boundary. Doing it in Makkah, as almost everyone does, satisfies every school.',
      },
      { type: 'h', text: 'During the rest of your stay' },
      {
        type: 'bullets',
        items: [
          'Pray as many of the five daily prayers as you can in Masjid al-Haram. One prayer there is worth 100,000 prayers elsewhere (Ahmad, Ibn Majah).',
          "Perform extra (nafl) Tawafs. These are done in normal clothes, with no Idtiba, Raml or Sa'i.",
          "Read Qur'an, give charity, and spend time in du'a.",
          "Before leaving Makkah, many scholars recommend a farewell Tawaf (Tawaf al-Wada'). It is obligatory for Hajj and recommended after Umrah. (Some scholars hold it wajib for Umrah pilgrims too.)",
        ],
      },
    ],
  },
  {
    id: 'special-situations',
    number: 10,
    title: 'Special Situations',
    subtitle: 'Periods, broken wudu, doubts, illness, children',
    icon: 'help-circle-outline',
    group: 'help',
    blocks: [
      {
        type: 'table',
        rows: [
          {
            label: 'Period or post-natal bleeding',
            value: 'Enter Ihram at the Miqat as normal (ghusl, intention, Talbiyah). Do not perform Tawaf until you are pure and have taken a ghusl. You may wait in Ihram, recite dhikr and make du\'a. Then complete Tawaf, Sa\'i and trimming. If your flight leaves before you are clean, consult a scholar, because opinions differ on necessity.',
          },
          {
            label: 'Wudu breaks during Tawaf',
            value: "Leave, renew your wudu, and return. Many scholars allow you to continue from the round you were on; others say restart. If it breaks during Sa'i, simply continue, since wudu isn't required.",
          },
          {
            label: "Prayer time during Tawaf or Sa'i",
            value: 'Join the congregation, then continue from where you stopped. Many say to complete the round you were in from the start.',
          },
          {
            label: 'Doubt about the count',
            value: "Go with the lower number you're certain of. If the doubt comes only after you have finished, ignore it.",
          },
          {
            label: 'Elderly, ill or disabled',
            value: "Tawaf and Sa'i can be done in a wheelchair or electric cart (the upper floors have dedicated routes). Someone pushing a wheelchair may make their own intention for their own Tawaf at the same time.",
          },
          {
            label: 'Children',
            value: "A child's Umrah is valid and rewarded, but does not replace the obligation after puberty. A guardian makes the intention for a young child, carries them through the rites, and avoids dressing boys in stitched clothes.",
          },
          { label: 'Exhaustion', value: "You may rest between Tawaf and Sa'i, and sit to rest during Sa'i. Keep the rites in order." },
          {
            label: 'Umrah for someone else',
            value: 'You may perform Umrah for a deceased person, or for someone permanently unable, after performing your own. Make the intention for them at the Miqat: "Labbayk \'umratan \'an (name)."',
          },
          {
            label: 'Lost your group',
            value: 'Go to your pre-agreed gate number. Staff in the Haram can help, and the card with your hotel address in Arabic will help taxis.',
          },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Penalties',
        text: "Rulings on dam (sacrifice) and fidyah depend on the exact situation and madhab. If something goes wrong, don't guess. Ask a qualified scholar (there are help desks inside the Haram) or your group's religious guide.",
      },
    ],
  },
  {
    id: 'mistakes',
    number: 11,
    title: 'Common Mistakes',
    subtitle: '15 mistakes pilgrims often make',
    icon: 'alert-outline',
    group: 'help',
    blocks: [
      {
        type: 'steps',
        items: [
          'Passing the Miqat without Ihram, especially on flights. Be ready before the announcement.',
          'Thinking the clothes alone are Ihram. Ihram begins with the intention, not when you put on the sheets.',
          "Keeping the shoulder bare all the time. Idtiba' is only for the Tawaf of Umrah; cover the shoulder for prayer and everything else.",
          'Starting Tawaf before the Black Stone line, so the first round is incomplete.',
          "Walking through Hijr Isma'il during Tawaf. Rounds inside it do not count.",
          'Pushing and harming people to kiss the Black Stone. Kissing it is sunnah; harming others is haram.',
          'Kissing or gesturing to the Yemeni Corner. Only touch it, if you can.',
          "Believing each round has a set du'a that must be read from a booklet. Speak to Allah from your heart.",
          "Praying the two rak'ahs right at the Maqam in heavy crowds, blocking Tawaf.",
          'Counting Safa → Marwah → Safa as one lap, which ends up as 14 laps.',
          "Raising the hands as if starting prayer on Safa and Marwah. Raise them for du'a instead.",
          'Men cutting only a few strands of hair, or women cutting more than needed or in public.',
          'Using scented wipes, soap or deodorant while in Ihram.',
          'Spending the time on photos and phone calls instead of worship. Capture memories in your heart.',
          'Arguing, complaining or losing patience. This is a journey of worship; good character is part of a mabrur (accepted) visit.',
        ],
      },
    ],
  },
  {
    id: 'madinah',
    number: 13,
    title: 'Visiting Madinah',
    subtitle: "Masjid an-Nabawi, Rawdah, Quba', Baqi', Uhud",
    icon: 'mosque',
    group: 'reference',
    blocks: [
      {
        type: 'p',
        text: "Visiting Madinah is not part of Umrah, but most pilgrims go, and it is a great blessing. The intention should be to visit the Prophet's Mosque (Masjid an-Nabawi), where one prayer is better than 1,000 prayers elsewhere, except Masjid al-Haram (Bukhari & Muslim). Ihram is not needed for Madinah.",
      },
      { type: 'h', text: 'Places to visit' },
      {
        type: 'bullets',
        items: [
          'Masjid an-Nabawi: pray there, and pray in the Rawdah (between the Prophet\'s ﷺ house and his minbar), which he called "a garden from the gardens of Paradise" (Bukhari & Muslim). Rawdah visits currently require a booking through the Nusuk app.',
          'Greeting the Prophet ﷺ and his two Companions at their graves (see below).',
          "Masjid Quba': the first mosque built in Islam. Whoever purifies himself at home and then prays there gets a reward like that of an Umrah (Ibn Majah, Nasa'i).",
          "Al-Baqi' (graveyard of many Companions) and Uhud (the martyrs of the Battle of Uhud): visit to remember the Hereafter and to make du'a for them.",
        ],
      },
      { type: 'dua', id: 'greetProphet' },
      { type: 'dua', id: 'greetCompanions' },
      { type: 'dua', id: 'graves' },
      { type: 'dua', id: 'salawat' },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Etiquette',
        text: "Speak softly near the Prophet's ﷺ grave, don't push in the crowds, and face the qiblah when making du'a, asking Allah directly.",
      },
    ],
  },
  {
    id: 'checklist',
    number: 14,
    title: 'Quick Checklist',
    subtitle: 'The whole Umrah on one page, tick as you go',
    icon: 'format-list-checks',
    group: 'reference',
    blocks: [
      {
        type: 'checklist',
        id: 'quick-ihram',
        title: '① Ihram',
        items: [
          'Nails, hair, ghusl',
          'Men: two sheets and open sandals. Women: modest clothing, no niqab or gloves',
          "Two rak'ahs (optional)",
          "Intention before the Miqat: Labbayk Allāhumma 'umrah",
          'Talbiyah until Tawaf',
          'Avoid all Ihram prohibitions',
        ],
      },
      {
        type: 'checklist',
        id: 'quick-tawaf',
        title: '② Tawaf',
        items: [
          'In wudu',
          "Stop Talbiyah; men do Idtiba'",
          'Start at the Black Stone: Bismillāhi Allāhu akbar',
          "7 rounds counter-clockwise, outside Hijr Isma'il",
          'Raml in rounds 1–3 (men)',
          'Rabbanā ātinā … between Yemeni Corner and Black Stone',
          'Cover the shoulder after round 7',
        ],
      },
      {
        type: 'checklist',
        id: 'quick-prayer',
        title: '③ Prayer & Zamzam',
        items: [
          'Recite Wattakhidhū min maqāmi Ibrāhīma muṣallā',
          "Two rak'ahs (al-Kafirun, al-Ikhlas)",
          "Drink Zamzam and make du'a",
          'Touch the Black Stone if easy (optional)',
        ],
      },
      {
        type: 'checklist',
        id: 'quick-sai',
        title: "④ Sa'i",
        items: [
          'At Safa: Innaṣ-Ṣafā wal-Marwata… (once)',
          "Face the Ka'bah: takbir, dhikr and du'a ×3",
          'Men jog between the green lights',
          'Same at Marwah',
          '7 laps, ending at Marwah',
        ],
      },
      {
        type: 'checklist',
        id: 'quick-halq',
        title: '⑤ Halq / Taqsir',
        items: [
          'Men: shave, or trim the whole head',
          "Women: cut a fingertip's length",
          'Ihram restrictions lifted',
          'Al-ḥamdu lillāhil-ladhī bi ni\'matihi…',
        ],
      },
      {
        type: 'checklist',
        id: 'quick-home',
        title: 'Before going home',
        items: [
          'Farewell Tawaf (recommended)',
          "Du'a for acceptance",
          "Zamzam for home (check your airline's rules)",
          'Keep up the good habits you built',
        ],
      },
    ],
  },
  {
    id: 'glossary',
    number: 15,
    title: 'Glossary',
    subtitle: 'Terms used in this guide',
    icon: 'book-alphabet',
    group: 'reference',
    blocks: [
      {
        type: 'table',
        rows: [
          { label: 'Dam', value: 'Sacrifice of a sheep or goat in the Haram as an expiation' },
          { label: 'Fidyah', value: 'Compensation: fasting 3 days, feeding 6 poor people, or a sacrifice' },
          { label: 'Haram', value: 'The sacred precinct of Makkah (also the Masjid itself)' },
          { label: 'Hajar al-Aswad', value: "The Black Stone, set in the eastern corner of the Ka'bah, where Tawaf begins" },
          { label: 'Halq / Taqsir', value: 'Shaving the head / shortening the hair' },
          { label: "Hijr Isma'il", value: "The semi-circular walled area beside the Ka'bah, part of the Ka'bah itself" },
          { label: "Idtiba'", value: 'Men leaving the right shoulder bare during the Tawaf of Umrah' },
          { label: 'Ihram', value: 'The sacred state entered with intention; also the white garments' },
          { label: 'Istilam', value: 'Touching, or pointing toward, the Black Stone' },
          { label: 'Maqam Ibrahim', value: "The stone bearing Ibrahim's footprints, near the Ka'bah" },
          { label: 'Miqat', value: 'The boundary at which Ihram must be entered' },
          { label: 'Multazam', value: "The wall between the Black Stone and the Ka'bah's door" },
          { label: 'Raml', value: 'Brisk walking by men in the first three rounds of Tawaf' },
          { label: 'Rukn al-Yamani', value: "The Yemeni Corner, the south-western corner of the Ka'bah" },
          { label: "Sa'i", value: 'Walking seven laps between Safa and Marwah' },
          { label: 'Talbiyah', value: 'The pilgrim\'s chant, "Labbayk Allāhumma labbayk…"' },
          { label: 'Tawaf', value: "Circling the Ka'bah seven times" },
          { label: "Tamattu'", value: 'Performing Umrah in the Hajj months, leaving Ihram, then entering it again for Hajj' },
        ],
      },
      {
        type: 'callout',
        tone: 'note',
        text: 'This guide is for general education. For rulings on your particular situation, consult a qualified scholar.',
      },
    ],
  },
];

export const SECTION_GROUPS: { id: SectionGroup; title: string; subtitle: string }[] = [
  { id: 'prepare', title: 'Prepare', subtitle: 'Before you leave home' },
  { id: 'rites', title: 'The Rites', subtitle: 'Step by step in Makkah' },
  { id: 'help', title: 'Help', subtitle: 'When something goes wrong' },
  { id: 'reference', title: 'Reference', subtitle: 'Madinah, checklist, glossary' },
];

export const RITES = SECTIONS.filter((s) => s.rite !== undefined).sort((a, b) => (a.rite ?? 0) - (b.rite ?? 0));

export function getSection(id: string): Section | undefined {
  return SECTIONS.find((s) => s.id === id);
}

/** The section that follows this one in reading order (used for "Next" at the bottom of a chapter). */
export function getNextSection(id: string): Section | undefined {
  const index = SECTIONS.findIndex((s) => s.id === id);
  return index >= 0 ? SECTIONS[index + 1] : undefined;
}
