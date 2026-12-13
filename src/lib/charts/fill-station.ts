export const imageSizesMiB = {
  "2024–25": { kernel: 8.86, rootfs: 2112, image: 2628 },
  "2025–26": { kernel: 10.36, rootfs: 9.65, image: 20.08 },
  "2026–27": { kernel: 4.49, rootfs: 13.3, image: 17.86 },
}

export type Year = keyof typeof imageSizesMiB

/** The OSPI flash slot the image boots from: maxFitSize in nix/mixos-modules/fill-station-base/fit/build-fit-image.nix. */
export const flashPartitionBytes = 0x37c0000

export const flashPartitionMiB = flashPartitionBytes / 2 ** 20
