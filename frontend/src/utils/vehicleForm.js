export function vehicleFormData(fd) {
  // Preserve the File object; JSON serialization turns a File into {}.
  const image = fd.get('image');
  if (!(image instanceof Blob) || image.size === 0) fd.delete('image');
  fd.set('available', String(fd.has('available')));
  fd.set('featured', String(fd.has('featured')));
  // ac is a select, so presence alone must NOT be used as its value.
  fd.set('ac', String(fd.get('ac') === 'true'));
  return fd;
}
