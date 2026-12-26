/**
 * ============================================================================
 *  A LITTLE WORLD MADE FOR YOU ♡ — CENTRAL PERSONALISATION CONFIG
 * ============================================================================
 *  Update ONLY this file to personalise names, dates, photos, memories,
 *  Open When letters, voice message, bucket list, secret diary,
 *  birthday letter, and background music.
 *
 *  ASSET LOCATIONS:
 *  - Photographs -> `public/assets/photos/` (e.g. '/assets/photos/mem-1.jpg')
 *  - Audio files -> `public/assets/audio/`  (e.g. '/assets/audio/voice-message.mp3')
 * ============================================================================
 */

export type PlaceholderTheme =
  | 'bouquet'
  | 'coffee'
  | 'sunset'
  | 'stars'
  | 'picnic'
  | 'vinyl'
  | 'letters'
  | 'cake';

export interface MemoryPhoto {
  id: string;
  /** Path inside public/assets/photos/, e.g. '/assets/photos/mem-1.jpg'. */
  image: string;
  slotLabel: string;
  suggestedFile: string;
  caption: string;
  dateLabel: string;
  noteOnBack: string;
  rotation: number;
  aspect: 'portrait' | 'square' | 'tall';
  objectPosition?: string;
  tapeVariant: 'blush' | 'lavender' | 'cream' | 'cherry';
}

export interface HappyJarNote {
  id: string;
  category: string;
  text: string;
}

export interface OpenWhenLetter {
  id: string;
  prompt: string;
  shortLabel: string;
  ribbonColor: string;
  salutation: string;
  body: string[];
  closing: string;
}

export type BucketCategory =
  | 'Places to visit'
  | 'Food to try'
  | 'Things to experience'
  | 'Cute couple activities'
  | 'Silly adventures';

export interface BucketListItem {
  id: string;
  category: BucketCategory;
  title: string;
  note: string;
}

export type VisionPillar = 'Love & Us' | 'Adventures' | 'Big Goals' | 'Cosy Rituals';
export type VisionPalette = 'blush' | 'lavender' | 'cream' | 'sage';

export interface VisionCard {
  id: string;
  pillar: VisionPillar;
  kind: 'photo' | 'affirmation' | 'note';
  title: string;
  caption: string;
  image?: string;
  placeholderTheme?: PlaceholderTheme;
  palette: VisionPalette;
  rotation: number;
  pinStyle: 'pearl' | 'tape';
  isCustom?: boolean;
}

export type TicketPalette = 'blush' | 'lavender' | 'cream' | 'peach';

export interface LoveTicket {
  id: string;
  serial: string;
  tag: string;
  title: string;
  promise: string;
  palette: TicketPalette;
  isCustom?: boolean;
}

export const birthdayConfig = {
  siteTitle: 'A Little World Made For You ♡',

  /** Her name and nickname */
  recipientName: 'umm',
  recipientNickname: 'theodore',
  /** Your name or nickname */
  senderName: 'Manish',
  /** Initial or heart symbol shown on wax seals */
  sealMonogram: '♡',

  /** Target birthday: January 5, 2027 00:00 (Asia/Kolkata under the hood) */
  birthdayDateISO: '2027-01-05T00:00:00+05:30',
  birthdayDisplayDate: 'January 5, 2027',
  timezone: 'Asia/Kolkata',

  /** Opening Website Access Lock (client-side gate) */
  accessGate: {
    eyebrow: 'Private Little World',
    title: 'Only For My Favourite Person ♡',
    subtitle: 'Enter the secret password to unlock your birthday surprise.',
    passcode: 'manishummu17',
    buttonLabel: 'Unlock Surprise ♡',
  },

  /** EXPERIENCE 1: Secret Entrance */
  secretEntrance: {
    eyebrow: 'A little secret kept just for you',
    line1: 'Hey theodore...',
    line2: 'I made a little something for you.',
    buttonLabel: 'Open your surprise ♡',
  },

  /** EXPERIENCE 2: Birthday Landing */
  hero: {
    badge: 'A sweet little world made for my cutie',
    heading: 'Happy Birthday, ummu ♡',
    subtitle:
      'Today I get to celebrate my favourite person.',
    ctaLabel: 'Explore Our Little World',
    countdownHeading: 'Counting down the moments until your birthday',
    birthdayCelebrationTitle: 'Happy Birthday, umm! It’s Your Day ♡',
    birthdayCelebrationMessage:
      'January 5 is finally here — may today wrap you in warmth, sweet surprises, and all the love your heart can hold.',
  },

  /** EXPERIENCE 3: Our Little Memories (Aligned 4x2 Polaroid Gallery) */
  memories: {
    eyebrow: 'Chapter I • Polaroid Scrapbook',
    title: 'Our Little Memories',
    subtitle:
      'Eight little snapshots of my favourite person and me. Click any Polaroid to see the full photograph ♡',
    items: [
      {
        id: 'mem-1',
        image: '/assets/photos/mem-1.jpg',
        slotLabel: 'Photo 01',
        suggestedFile: 'mem-1.jpg',
        caption: 'Standing right beside my favourite person ♡',
        dateLabel: 'Memory 01',
        rotation: 0,
        aspect: 'portrait',
        objectPosition: '50% 24%',
        tapeVariant: 'blush',
      },
      {
        id: 'mem-2',
        image: '/assets/photos/mem-2.jpg',
        slotLabel: 'Photo 02',
        suggestedFile: 'mem-2.jpg',
        caption: 'Sweet park close-ups & quiet smiles',
        dateLabel: 'Memory 02',
        rotation: 0,
        aspect: 'portrait',
        objectPosition: '50% 40%',
        tapeVariant: 'cream',
      },
      {
        id: 'mem-3',
        image: '/assets/photos/mem-3.jpg',
        slotLabel: 'Photo 03',
        suggestedFile: 'mem-3.jpg',
        caption: 'Cute little bows & café memories',
        dateLabel: 'Memory 03',
        rotation: 0,
        aspect: 'portrait',
        objectPosition: '50% 35%',
        tapeVariant: 'lavender',
      },
      {
        id: 'mem-4',
        image: '/assets/photos/mem-4.jpg',
        slotLabel: 'Photo 04',
        suggestedFile: 'mem-4.jpg',
        caption: 'Strolling past vintage classics together',
        dateLabel: 'Memory 04',
        rotation: 0,
        aspect: 'portrait',
        objectPosition: '50% 48%',
        tapeVariant: 'cherry',
      },
      {
        id: 'mem-5',
        image: '/assets/photos/mem-5.jpg',
        slotLabel: 'Photo 05',
        suggestedFile: 'mem-5.jpg',
        caption: 'Little flowers & the cutest thumbs up ♡',
        dateLabel: 'Memory 05',
        rotation: 0,
        aspect: 'portrait',
        objectPosition: '50% 36%',
        tapeVariant: 'lavender',
      },
      {
        id: 'mem-6',
        image: '/assets/photos/mem-6.jpg',
        slotLabel: 'Photo 06',
        suggestedFile: 'mem-6.jpg',
        caption: 'Under the shade of our favourite tree',
        dateLabel: 'Memory 06',
        rotation: 0,
        aspect: 'portrait',
        objectPosition: '50% 35%',
        tapeVariant: 'blush',
      },
      {
        id: 'mem-7',
        image: '/assets/photos/mem-7.jpg',
        slotLabel: 'Photo 07',
        suggestedFile: 'mem-7.jpg',
        caption: 'My favourite bright smile across the table',
        dateLabel: 'Memory 07',
        rotation: 0,
        aspect: 'portrait',
        objectPosition: '50% 32%',
        tapeVariant: 'cream',
      },
      {
        id: 'mem-8',
        image: '/assets/photos/mem-8.jpg',
        slotLabel: 'Photo 08',
        suggestedFile: 'mem-8.jpg',
        caption: 'Forever my prettiest memory ♡',
        dateLabel: 'Memory 08',
        rotation: 0,
        aspect: 'portrait',
        objectPosition: '50% 36%',
        tapeVariant: 'cherry',
      },
    ] as MemoryPhoto[],
  },

  /** EXPERIENCE 4: Unique Interactive Jar of Happy Notes */
  happyJar: {
    eyebrow: 'Chapter II • Pull A Paper Star',
    title: 'Our Little Jar of Happy Notes',
    subtitle:
      'Tap the glass jar whenever you want a sweet reminder, a little compliment, or a cosy date voucher — and drop your own stars inside too.',
    notes: [
      {
        id: 'jar-1',
        category: 'Sweet Reminder',
        text: 'Out of every person in the whole world, my heart still chooses you in every single room.',
      },
      {
        id: 'jar-2',
        category: 'Love Voucher',
        text: 'Redeem this paper star anytime for one extra-long hug and your favourite snack.',
      },
      {
        id: 'jar-3',
        category: 'Little Truth',
        text: 'Your smile is genuinely my favourite thing to see — it fixes my whole day in seconds.',
      },
      {
        id: 'jar-4',
        category: 'Sweet Reminder',
        text: 'Thank you for making ordinary afternoons feel like memories I want to keep forever.',
      },
      {
        id: 'jar-5',
        category: 'Love Voucher',
        text: 'Redeem this star for a spontaneous coffee & pastry date — my treat, no excuses!',
      },
      {
        id: 'jar-6',
        category: 'Little Truth',
        text: 'Even in complete silence, just sitting right next to you feels like home.',
      },
      {
        id: 'jar-7',
        category: 'For Your Smile',
        text: 'Reminder: you are wildly loved, endlessly appreciated, and completely irreplaceable to me, umm.',
      },
      {
        id: 'jar-8',
        category: 'Love Voucher',
        text: 'Redeem this paper star for forehead kisses and zero worries for the rest of the evening.',
      },
    ] as HappyJarNote[],
  },

  /** EXPERIENCE 6: Open When Letters */
  openWhen: {
    eyebrow: 'Chapter III • Envelopes For Every Mood',
    title: 'Open When Letters',
    subtitle:
      'Whenever you need a little warmth from me, choose the envelope that matches your moment.',
    letters: [
      {
        id: 'ow-sad',
        prompt: "Open when you're sad",
        shortLabel: 'For heavy days',
        ribbonColor: '#E9A9BC',
        salutation: 'Hey theodore,',
        body: [
          ' Reminder that it is okay to have quiet or heavy days, and that you never have to carry anything alone.]',
          'Take a deep breath, drink some water, and remember how deeply loved you are right now.',
        ],
        closing: 'Holding you tight in my thoughts, Yours Manish ♡',
      },
      {
        id: 'ow-miss',
        prompt: 'Open when you miss me',
        shortLabel: 'When miles feel long',
        ribbonColor: '#B94763',
        salutation: 'My favourite person,',
        body: [
          'If you are missing me right now, remember that we are gonna meet today and next asap',
          'I am waiting to see you each and every time .',
        ],
        closing: 'Always yours, Manish ♡',
      },
      {
        id: 'ow-smile',
        prompt: 'Open when you need a smile',
        shortLabel: 'A little dose of joy',
        ribbonColor: '#E59BB0',
        salutation: 'Hey cutie,',
        body: [
          'Remember how happy and chaos, we will be when we are together',
          'Your smile is genuinely my favourite sight in the whole world.',
        ],
        closing: 'Smiling just thinking of you, Your Man ♡',
      },
      {
        id: 'ow-overthinking',
        prompt: "Open when you're overthinking",
        shortLabel: 'Quiet your mind',
        ribbonColor: '#B89BD4',
        salutation: 'Breathe gently, love,',
        body: [
          ' Reassuring you gently that not every noisy thought deserves to be believed, and you are doing so much better than you think.',
          ' Reminding you that I am on your side — today, tomorrow, and always.',
        ],
        closing: 'Right beside you, Yours Manish ♡',
      },
      {
        id: 'ow-special',
        prompt: 'Open when you need a reminder of how special you are',
        shortLabel: 'Always remember this',
        ribbonColor: '#C96880',
        salutation: 'To my dearest umm,',
        body: [
          ' All the quiet ways you make the world softer, kinder, and brighter just by being you are.',
          'I am Reminding you are, that out of everyone in the world, you are irreplaceable to me.',
        ],
        closing: 'Forever admiring you, Yours Manish ♡',
      },
    ] as OpenWhenLetter[],
  },

  /** EXPERIENCE 7: Voice Message (Retro Cassette Player) */
  voiceMessage: {
    eyebrow: 'Chapter IV • Press Play With Care',
    heading: 'A little piece of my heart, in my voice.',
    subtitle:
      'Put your headphones on and press play when you are ready to listen.',
    tapeLabel: 'Side A • For theodore',
    /** Place your recording at `public/assets/audio/voice-message.mp3` */
    audioSrc: '/assets/audio/voice-message.mp3',
    placeholderHint:
      'Place your voice recording at public/assets/audio/voice-message.mp3 (or update voiceMessage.audioSrc in src/data/birthdayConfig.ts).',
  },

  /** EXPERIENCE 8: Our Future Bucket List */
  bucketList: {
    eyebrow: 'Chapter V • Adventures Waiting For Us',
    title: 'Our Future Bucket List',
    subtitle:
      'This blank notebook page is all yours ♡ Add the places, foods, dates, and silly adventures you want us to do together.',
    items: [] as BucketListItem[],
  },

  /** 2027 Vision Board For Us */
  visionBoard2027: {
    eyebrow: 'Chapter VI • Our 2027 Moodboard',
    title: '2027 Vision Board For Us',
    subtitle:
      'A dreamy collage of how 2027 feels for the two of us. Tap any card to claim a dream, or pin your own visions onto the board.',
    yearMantra: 'Soft mornings, bold dreams, endless laughter & more us in 2027',
    cards: [
      {
        id: 'vis-1',
        pillar: 'Love & Us',
        kind: 'affirmation',
        title: 'More unhurried evenings, tighter hugs & choosing each other daily',
        caption: 'No matter how busy 2027 gets, we always stay each other’s softest place to land.',
        palette: 'blush',
        rotation: -1.8,
        pinStyle: 'pearl',
      },
      {
        id: 'vis-2',
        pillar: 'Adventures',
        kind: 'photo',
        title: 'Golden Hour Getaways',
        caption: 'Collecting new sunsets, window-down playlists, and Polaroids from places we have never been.',
        image: '',
        placeholderTheme: 'sunset',
        palette: 'cream',
        rotation: 2.1,
        pinStyle: 'tape',
      },
      {
        id: 'vis-3',
        pillar: 'Big Goals',
        kind: 'note',
        title: 'Cheering Loudest For Your Dreams',
        caption: 'Watching you shine, hit your milestones, and celebrating every single win with cake and flowers.',
        palette: 'lavender',
        rotation: -1.4,
        pinStyle: 'tape',
      },
      {
        id: 'vis-4',
        pillar: 'Cosy Rituals',
        kind: 'photo',
        title: 'Slow Coffee & Bakery Mornings',
        caption: 'Sweet treats, long walks, and talking about everything and nothing for hours.',
        image: '',
        placeholderTheme: 'coffee',
        palette: 'sage',
        rotation: 1.7,
        pinStyle: 'pearl',
      },
      {
        id: 'vis-5',
        pillar: 'Love & Us',
        kind: 'photo',
        title: 'Stargazing & Late-Night Talks',
        caption: 'Quiet nights wrapped in warmth, sharing secrets and laughing until our cheeks hurt.',
        image: '',
        placeholderTheme: 'stars',
        palette: 'lavender',
        rotation: -2.2,
        pinStyle: 'tape',
      },
      {
        id: 'vis-6',
        pillar: 'Cosy Rituals',
        kind: 'affirmation',
        title: '365 days of blooming together, hand in hand',
        caption: '!',
        palette: 'cream',
        rotation: 1.5,
        pinStyle: 'pearl',
      },
    ] as VisionCard[],
  },

  /** GOLDEN ROSE-FOIL SCRATCH-OFF LOVE TICKETS */
  loveTickets: {
    eyebrow: 'Keepsake Booth • Scratch-Off Love Passes',
    title: 'Little Love Passes For You',
    subtitle:
      'Rub the rose-gold foil gently with your finger or cursor to reveal four real-life treats waiting whenever you want to claim them ♡',
    items: [
      {
        id: 'tkt-1',
        serial: 'NO. 0105',
        tag: 'Anytime Pass',
        title: 'Your Pick Dessert & Coffee Date',
        promise: 'My treat, zero rushing, and as many sweet pastries as you want.',
        palette: 'blush',
      },
      {
        id: 'tkt-2',
        serial: 'NO. 0106',
        tag: 'Cosy Pass',
        title: 'Unlimited Forehead Kisses & Cuddles',
        promise: 'Redeemable whenever you feel tired, overthinking, or just want extra warmth.',
        palette: 'lavender',
      },
      {
        id: 'tkt-3',
        serial: 'NO. 0107',
        tag: 'Royal Pass',
        title: 'You Decide Everything Day',
        promise: 'What we eat, where we go, what song plays in the background — full veto power!',
        palette: 'cream',
      },
      {
        id: 'tkt-4',
        serial: 'NO. 0108',
        tag: 'Forever Pass',
        title: 'One Surprise Tulip Bouquet Delivery',
        promise: 'Fresh flowers handed straight to you with the biggest squeeze from Manish.',
        palette: 'peach',
      },
    ] as LoveTicket[],
  },

  /**
   * EXPERIENCE 9: Secret Room (Playful client-side locked diary — not real security)
   * Change `passcode` to an inside joke, pet name, or special date!
   */
  secretRoom: {
    eyebrow: 'Chapter VI • Locked Diary',
    title: 'The Secret Page',
    subtitle:
      'Only one person knows the little secret word that opens this locked page.',
    passcode: 'forever',
    hint: 'Hint: Secret word will be obtained once you decode this "How long are we gonna stay together" — if you were not able to decode it, the secret word is "forever" (I am giving this with anger—!)',
    unlockedHeading: 'You Found Our Secret Page ♡',
    secretMessage: 'Ukw I love you sooooooooo muchh!!',
    specialPhoto: '/assets/photos/secret-photo.jpg',
    specialPhotoTheme: 'stars' as PlaceholderTheme,
    specialPhotoCaption: 'Our secret keepsake photo ♡',
    finalSurpriseNote: '',
  },

  /** EXPERIENCE 10: My Birthday Letter */
  birthdayLetter: {
    eyebrow: 'Chapter VII • From My Heart To Yours',
    title: 'My Birthday Letter',
    subtitle: 'Tap the ribbon seal to unfold the letter written just for your birthday.',
    salutation: 'My Dearest umm,',
    paragraphs: [
      ' Today is so special for me, it feels amazing and how grateful you are to celebrate another year of your life.',
      ' Everyday things you does that make my life warmer, softer, and happier.',
      ' I hope this year will be filled with — me, peace, laughter, bold dreams coming true, and gentle mornings.',
      ' A heartfelt promise reminding you how cherished you were, before, today and every day after.',
    ],
    closing: 'With all my love,',
    signature: 'Yours, Manish ♡',
    postscript: 'P.S. Scroll to the very last page for your birthday cake & wish.',
  },

  /** EXPERIENCE 11: My Sweet Birthday Wish */
  grandFinale: {
    eyebrow: 'Chapter VIII • Make A Birthday Wish',
    title: 'My Sweet Birthday Wish',
    subtitle:
      'Close your eyes, picture your sweetest wish for the year ahead, and tap every candle to blow it out.',
    /** Place a 15s voiced Happy Birthday song at `public/assets/audio/happy-birthday.mp3` (optional) */
    songAudioSrc: '/assets/audio/happy-birthday.mp3',
    relightButton: 'Light the Candles Again',
    postBlowoutHeading: 'Happy Birthday, umm! ✨',
    finalGreeting:
      'Happy Birthday, my favourite person. I hope this year gives you a thousand reasons to smile. You deserve all the beautiful things in this world. I am so lucky to have you. ♡',
  },

  /** GLOBAL FEATURES: Background music & Virtual Hug */
  music: {
    audioSrc: '/assets/audio/background-music.mp3',
    trackTitle: 'Batiska',
    subtitle: 'Tap to play music',
  },

  virtualHug: {
    buttonLabel: 'Virtual Hug ♡',
    messages: [
      'Sending you the biggest, warmest squeeze right through the screen! ♡',
      'Consider yourself wrapped in a 10-second cosy bear hug.',
      'Here is a gentle forehead kiss and a pocketful of warmth whenever you need it.',
    ],
  },
};
