const textConfig = {
  landing: {
    title: "Hey Jigglypuff! 💕",
    subtitle: "I Wanted to do something special for you, so I made something special just for you...",
    lastLine: "Click below to see what it is! ✨",
    button: "Open My Heart 💖",
    footer: "Made with love, only for you 💕",
  },
  landing: {
    title: "Happy New Year 2027! 🎉",
    subtitle: "Avuu ko lots of joy, success, and endless happiness in the coming year!",
    lastLine: "Click below to start your New Year journey! hihi ✨",
    button: "Begin Celebration 🎊",
    footer: "Cheers to a wonderful 2027! 🎉",
  },

  // ActivityPage/Letter configuration
  letter: {
    headerTitle: "A New Year Letter 💌",
    headerSubtitle: "Warm wishes for 2027",
    letterHeaderTitle: "My Love",
    letterMessage: `My Avuuu,

Thank you so much for brightening my 2026. You are the sun to my dark days, my forever happiness, my breath of fresh air, and a home and place where I want to stay forever. You have a special place in my heart that no one can ever take. Thank you for always listening to me and being my emotional home, where I can feel weak without being judged. Every day, I'm falling more and more in love with you, and I'm so, so excited to live every moment with you, baby.

I LOVE YOU SO MUCH! ❤️`,
    letterSignature: "💕",
    envelopeClickHint: "Click to open your New Year wish",
    specialDeliveryText: "Special Delivery 🎉",
    continueButton: "Continue To Celebrate ✨"
  },

  chillZone: {
    heading: "A Dedicated Playlist For You",
    subheading: "I Hope You'll Like It",
    chooseTrackHint: "Choose a track to start vibing ✨",
    continueButton: "Continue to Next ✨",
    tracks: [
      { id: 1, title: "Inaam", caption: "Dil ye Kurbaan Mera 💞" },
      { id: 2, title: "Die with a Smile", caption: "If the World was Ending, I wanna be next to you. 🤍" },
      { id: 3, title: "Dil ka Jo Haal hai", caption: "Wo tuje kese Byan Krey 💞" }
    ]
  },

  cards: {
    heading: "Some Special Cards For You",
    subheading: "Click each card to reveal a special message!",
    tapLabel: "✨ Tap!",
    progress: {
      start: "Start by tapping any card above ✨",
      discovered: (n, total) => `${n} of ${total} messages discovered! Keep exploring 💕`,
      complete: "Amazing! You've discovered all the messages! 🎉"
    },
    popup: {
      title: "All Messages Unlocked!",
      message: "Each message is a piece of my heart that belongs to you forever. ✨",
      openFinal: "Open the Final Letter 💌",
      stay: "Stay here a bit longer"
    },
    cardMessages: [
      "You're my favorite kind of memory, the one that makes me smile without even realizing it. 💖",
      "It feels like i have a crush on you till now, will make sure to do more baateinnn with my avuu ✨",
      "Your eyes, Your face, the way you talk and smile, the way you giggle, the way you say I don't like you. I Love Every Single thing Avuu.🌸"
    ]
  },
  
  finalLetter: {
    title: "Final New Year Wish",
    sealingText: "Sealing your wish...",
    sealButton: "Seal this Wish 🎉",
    restartButton: "Restart",
    sealedTitle: "Wish Sealed for 2027",
    sealedSubtitle: "Wishing You a Wonderful Year!",
    typedDefault: "Happy New Year! 🎊",
    experienceAgain: "Experience Again ✨",
    sendKissButton: "Send a Virtual Hug 🤗",
    dateLocale: "en-US",
    // Letter content
    letterGreeting: "My Bachaa,",
    letterParagraphs: [
      "May 2027 bring you gentle mornings, small victories, and warm moments that remind you how deeply you're loved.",
      "Celebrate each day knowing someone here is always cheering for you; cherish the memories we share and hold onto the promise of the ones we'll build together.",
      "Every little thing you do matters more than you know and will continue to do so. I'll love you more and more deeply.",
      "Wishing you a year of more peace and feel loved, and the excitement for the day we finally close this distance and celebrate side by side."
    ],
    sealingNote: "Sealing will finish the celebration."
  },

  common: {
    continue: "Continue to Next ✨",
    close: "Close",
    ok: "OK"
  }
};

export default textConfig;
