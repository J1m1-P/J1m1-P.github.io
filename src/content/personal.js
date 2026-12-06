import photoDimensions from "virtual:personal-photo-dimensions";

// Add photos from public/images/personal here and keep hover captions short.
// Dimensions are read automatically from the image files by Vite.
const photos = [
  {
    src: "/images/personal/great-trek-relay.jpg",
    alt: "Friends posing together at the Great Trek relay",
    caption: "UBC Great Trek Relay 🏃",
  },
  {
    src: "/images/personal/nerdy-jimmy.jpg",
    alt: "Jimmy smiling and raising a finger outdoors",
    caption: "☝️🤓",
  },
  {
    src: "/images/personal/gaming-cat.png",
    alt: "A kitten with its paws on a game controller",
    caption: "Me in my spare time 🎮",
  },
  {
    src: "/images/personal/biking-with-friends.jpg",
    alt: "Friends wearing bicycle helmets during a break on a wooded trail",
    caption: "Biking with friends 🚴",
  },
  {
    src: "/images/personal/friends-birthday.jpg",
    alt: "Friends making peace signs around a birthday candle",
    caption: "Birthday dinner 🎂",
  },
  {
    src: "/images/personal/tofu.jpg",
    alt: "Tofu the cat sitting inside a green bag",
    caption: "Tofu (my friends cat) 🐱",
  },
  {
    src: "/images/personal/halloween-aura-farm.JPG",
    alt: "Jimmy in a Halloween costume outdoors at night",
    caption: "Halloween aura farming 👻",
  },
  {
    src: "/images/personal/potluck.jpg",
    alt: "A potluck table covered with homemade dishes and desserts",
    caption: "Potluck 🍲",
  },
  {
    src: "/images/personal/godzilla-cloud.jpg",
    alt: "A cloud shaped like Godzilla above the trees beside the water",
    caption: "Godzilla 🐉",
  },
  {
    src: "/images/personal/meteor-shower.jpg",
    alt: "Friends sitting together by the water at night to watch a meteor shower",
    caption: "Meteor shower 🌠",
  },
  {
    src: "/images/personal/halloween-pne.jpg",
    alt: "Friends posing in bumper cars at the PNE on Halloween",
    caption: "Halloween at PNE 🎃",
  },
  {
    src: "/images/personal/beginner-band-flute.jpg",
    alt: "Jimmy holding a flute for beginner band",
    caption: "Beginner band 🎷",
  },
  {
    src: "/images/personal/supersizing.jpg",
    alt: "A restaurant table filled with small dessert bowls",
    caption: "Growing horizontally 🍽️",
  },
  {
    src: "/images/personal/cairn-graffiti.jpg",
    alt: "A collage of friends gathered around the painted engineering cairn",
    caption: "Cairn graffiti (it's legal) 🎨",
  },
  {
    src: "/images/personal/got-caught-slacking.jpg",
    alt: "A friend taking a selfie beside someone resting their head on a desk",
    caption: "Caught slacking 😴",
  },
  {
    src: "/images/personal/bouldering.jpg",
    alt: "A climber reaching for a green hold on an indoor bouldering wall",
    caption: "Bouldering 🧗",
  },
  {
    src: "/images/personal/squirrel.jpg",
    alt: "A black squirrel eating on the edge of a wooden bench",
    caption: "Squirrel 🐿️",
  },
].map((photo) => {
  const dimensions = photoDimensions[photo.src];
  if (!dimensions) throw new Error(`Personal photo not found: ${photo.src}`);
  return { ...photo, ...dimensions };
});

const sessionOrderKey = "personal-photo-order";
const shuffleGroupSize = 4;

const getSessionPhotoOrder = () => {
  const photosBySrc = new Map(photos.map((photo) => [photo.src, photo]));

  try {
    const savedPaths = window.sessionStorage.getItem(sessionOrderKey)?.split("\n") ?? [];
    if (
      savedPaths.length === photos.length &&
      new Set(savedPaths).size === photos.length &&
      savedPaths.every((src) => photosBySrc.has(src))
    ) {
      return savedPaths.map((src) => photosBySrc.get(src));
    }
  } catch {
    // If storage is unavailable, the order still stays fixed until reload.
  }

  const orderedPhotos = [...photos];
  // Shuffle nearby photos so each session has some variety without reshuffling the whole wall.
  for (let start = 0; start < orderedPhotos.length; start += shuffleGroupSize) {
    const end = Math.min(start + shuffleGroupSize, orderedPhotos.length);
    for (let index = end - 1; index > start; index -= 1) {
      const swapIndex = start + Math.floor(Math.random() * (index - start + 1));
      [orderedPhotos[index], orderedPhotos[swapIndex]] = [orderedPhotos[swapIndex], orderedPhotos[index]];
    }
  }

  try {
    window.sessionStorage.setItem(sessionOrderKey, orderedPhotos.map(({ src }) => src).join("\n"));
  } catch {
    // The module still shares this order between the gallery and the preloader.
  }

  return orderedPhotos;
};

export const personalPhotos = getSessionPhotoOrder();
