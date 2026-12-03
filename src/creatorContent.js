export const twitch = "https://www.twitch.tv/vanillabeamstv";
export const discord = "https://discord.gg/2DxZzVW3yj";
export const profiles = {
  TikTok: "https://www.tiktok.com/@vanillabeamstv",
  Instagram: "https://www.instagram.com/vanillabeamstv/",
  YouTube: "https://www.youtube.com/channel/UCDmY6JLZo_L5elPM_3_l6BQ",
};

// One entry per moment. Add verified cross-posts to its links.
// The first three social picks appear up front. The featured pick also powers the offline button.
export const moments = [
  {
    id: "solo-queue", featured: true, buttonLabel: "Solo queue at 4 am", game: "Dead by Daylight", format: "Clip",
    title: "solo queue at 4 am… I’ll take it?",
    art: "clock", links: {
      TikTok: "https://www.tiktok.com/@vanillabeamstv/video/7712686697540111647",
      Instagram: "https://www.instagram.com/vanillabeamstv/reel/DgSba4PRfK2/",
    },
  },
  {
    id: "rogue", game: "Marvel Rivals", format: "Reel",
    title: "only for rogue tho", art: "cards",
    links: { Instagram: "https://www.instagram.com/vanillabeamstv/reel/DfnqJENxL7i/" },
  },
  {
    id: "sweet-dreams", game: "Dead by Daylight", format: "52 min · YouTube",
    title: "DBD to fall asleep to, pt. 2", art: "moon",
    poster: "https://i.ytimg.com/vi/FgPA3VGpC54/hqdefault.jpg",
    links: { YouTube: "https://www.youtube.com/watch?v=FgPA3VGpC54" },
    previous: "https://www.youtube.com/watch?v=MEln2l20N5Q",
  },
  {
    id: "nice-beams", game: "Fortnite", format: "Clip",
    title: "the first time someone said “nice beams”", art: "beams",
    links: { TikTok: "https://www.tiktok.com/@vanillabeamstv/video/7702508534730132766" },
  },
  {
    id: "randoms", game: "Dead by Daylight", format: "Photo",
    title: "I freaking love randoms that do gens", art: "photo",
    links: { Instagram: "https://www.instagram.com/vanillabeamstv/p/DcMjArjRKsP/" },
  },
  {
    id: "scenic-route", game: "Dead by Daylight", format: "Short",
    title: "dude took the scenic route going around me", art: "route",
    poster: "https://i.ytimg.com/vi/EP9fV1Arobw/hqdefault.jpg",
    links: { YouTube: "https://www.youtube.com/shorts/EP9fV1Arobw" },
  },
  {
    id: "twins-chat", game: "Dead by Daylight", format: "Clip",
    title: "laughing about it in the Twins player’s chat", art: "twins",
    links: { TikTok: "https://www.tiktok.com/@vanillabeamstv/video/7712506669749505311" },
  },
  {
    id: "rivals-duo", game: "Marvel Rivals", format: "Clip",
    title: "Cloak & Dagger meets Invisible Woman", art: "duo",
    links: { TikTok: "https://www.tiktok.com/@vanillabeamstv/video/7712194818155351326" },
  },
  {
    id: "two-v-eight", game: "Dead by Daylight", format: "Reel",
    title: "two killers, eight survivors", art: "two",
    links: { Instagram: "https://www.instagram.com/vanillabeamstv/reel/DgNhRj8xA_T/" },
  },
  {
    id: "still-alive", game: "Dead by Daylight", format: "Short",
    title: "not dead yet", art: "alive",
    poster: "https://i.ytimg.com/vi/2ucoPYNlFDM/hqdefault.jpg",
    links: { YouTube: "https://www.youtube.com/shorts/2ucoPYNlFDM" },
  },
];
