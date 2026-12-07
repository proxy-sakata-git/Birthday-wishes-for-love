const CONFIG = {
  // 1. NAAM, AGE AUR MESSAGES (Yahin se badlein)
  personName: "Sweety",
  fromAge: 24,
  toAge: 25,
  greetingTitle: "Happy Birthday",
  subMessage: "May this year bring you closer to everything you're chasing.",
  sketchbookTitle: "Sketchbook",

  // Backup image agar koi file missing ho
  fallbackImage: "photos1.jpg",

  // 2. PHOTOS LIST (Apni files ke exact names yahan daalein)
  photos: [
    { src: "photos1.jpg", caption: "Cute 😋" },
    { src: "photos2.jpg", caption: "Baddie 😎" },
    { src: "photos3.jpg", caption: "My Love 💖" },
    { src: "photos4.jpg", caption: "Beautiful 🌸" },
    { src: "photos5.jpg", caption: "Dream Girl ✨" }
  ],

  // 3. SKETCHBOOK PAGES (Har spread mein left aur right page ka text aur photos)
  sketchbookPages: [
    {
      leftNote: "You are the light in the dark and cold nights — shining and encouraging.",
      rightNote: "Like the flowers in the spring, every moment with you blooms.",
      leftPhotos: ["photos1.jpg"],
      rightPhotos: ["photos2.jpg", "photos3.jpg"]
    },
    {
      leftNote: "Little memories that stay forever in the heart.",
      rightNote: "Here's to endless laughter and adventures ahead.",
      leftPhotos: ["photos4.jpg"],
      rightPhotos: ["photos5.jpg", "photos1.jpg"]
    },
    {
      leftNote: "Wishing you happiness today and always.",
      rightNote: "Happy Birthday once again!",
      leftPhotos: ["photos2.jpg"],
      rightPhotos: ["photos3.jpg", "photos4.jpg"]
    }
  ]
};
