const CONFIG = {
  personName: "Sweety",
  fromAge: 23,
  toAge: 24,
  greetingTitle: "Happy Birthday",
  subMessage: "May this year bring you closer to everything you're chasing.",
  sketchbookTitle: "Sketchbook",

  // Aapki root mein uploaded photos ke hisaab se default path
  fallbackImage: "photos1.jpg",

  // true rakhne par `photos` se sketchbook pages apne aap banenge
  autoFillSketchbook: true,
  photosPerSketchPage: 2,

  photos: [
    { src: "photos1.jpg", caption: "Cute 😋" },
    { src: "photos2.jpg", caption: "Baddie 😎" },
    { src: "photos3.jpg", caption: "My Love 💖" },
    { src: "photos4.jpg", caption: "Beautiful 🌸" },
    { src: "photos5.jpg", caption: "Dream Girl ✨" }
  ],

  // Jab autoFillSketchbook: false ho tab ye custom pages chalenge
  sketchbookPages: [
    {
      leftText: "You are the light in the dark and cold nights...",
      rightText: "Every little moment with you feels special.",
      images: ["photos1.jpg", "photos2.jpg"]
    },
    {
      leftText: "Little memories that stay forever.",
      rightText: "Here's to many more happy days ahead.",
      images: ["photos3.jpg", "photos4.jpg"]
    }
  ]
};
