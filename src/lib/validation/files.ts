const signatures: Array<{ mime: string; check: (bytes: Uint8Array) => boolean }> = [
  {
    mime: "image/jpeg",
    check: (bytes) => bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff,
  },
  {
    mime: "image/png",
    check: (bytes) =>
      bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47,
  },
  {
    mime: "image/webp",
    check: (bytes) =>
      bytes[0] === 0x52 &&
      bytes[1] === 0x49 &&
      bytes[2] === 0x46 &&
      bytes[3] === 0x46 &&
      bytes[8] === 0x57 &&
      bytes[9] === 0x45 &&
      bytes[10] === 0x42 &&
      bytes[11] === 0x50,
  },
  {
    mime: "image/heic",
    check: (bytes) => {
      const brand = String.fromCharCode(...bytes.slice(4, 12));
      return brand.includes("ftyp");
    },
  },
];

export function detectImageMime(bytes: Uint8Array) {
  return signatures.find((signature) => signature.check(bytes))?.mime ?? null;
}
