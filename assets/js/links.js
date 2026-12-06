/**
 * ZXAION NEWS — Centralized Ecosystem Links Configuration
 * Update any test ("percobaan") URLs below when official destinations are ready.
 */
window.ZXAION_LINKS = {
  // Layer 5: ZX Gallery
  zxGalleryWeb: 'https://zxaionverse.site',
  tiktok: 'https://www.tiktok.com/@zxaionofficial?_r=1&_t=ZS-9Bymc9J5AEK',
  pinterest: 'https://pin.it/2i31HFNb1',
  deviantart: 'https://www.deviantart.com', // link percobaan
  pixabay: 'https://pixabay.com', // link percobaan
  instagram: 'https://www.instagram.com/zxaion_official?lqvp=MWx3Mjd2a2ZucmM0OA==',
  facebook: 'https://www.facebook.com/share/1541fyz94Xi/',

  // Layer 6: ZAUDIO
  zaudioWeb: 'https://zxaudio.pages.dev',
  soundcloud: 'https://soundcloud.com', // link percobaan

  // Layer 7: ZXStore
  zxstoreWeb: 'https://zxaionverse.site/#zxstore', // link percobaan

  // Layer 8: ZE-books
  zebooksWeb: 'https://zxaionverse.site/#zebooks', // link percobaan

  // Layer 9: ZFootage
  zfootageWeb: 'https://zxaionverse.site/#zfootage', // link percobaan

  // Layer 10: ZXAION AI
  zxaionAiWeb: 'https://zxaionverse.site/#zai', // link percobaan

  // Layer 11: ZXAION Applications
  zxaionAppDownload: 'https://zxaionverse.site/#apps', // link percobaan

  // Layer 12: Community Chat
  discord: 'https://discord.gg/kjSmf6T2U',

  // Layer 16: Footer Only
  youtubeFooter: 'https://www.youtube.com/@Z.Vizuals',
};

document.addEventListener('DOMContentLoaded', () => {
  const links = window.ZXAION_LINKS || {};
  document.querySelectorAll('[data-link-key]').forEach((anchor) => {
    const key = anchor.getAttribute('data-link-key');
    if (key && links[key]) {
      anchor.setAttribute('href', links[key]);
      anchor.setAttribute('target', '_blank');
      anchor.setAttribute('rel', 'noopener noreferrer');
    }
  });
});
