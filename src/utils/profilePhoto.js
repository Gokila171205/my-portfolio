const profileImages = import.meta.glob(
  '../assets/profile/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP,AVIF}',
  {
    eager: true,
    import: 'default',
  }
);

export function getAboutProfilePhoto() {
  const entries = Object.entries(profileImages);
  const custom = entries.find(([path]) => !path.endsWith('editorial-studio.jpg'));
  const chosen = custom || entries[0];

  return {
    src: chosen ? chosen[1] : '',
    isUploadedPhoto: Boolean(chosen),
  };
}
