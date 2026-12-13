export const imageSizesMiB = {
  "2024–25": { kernel: 8.86, rootfs: 2112, image: 2628 },
  "2025–26": { kernel: 10.36, rootfs: 9.65, image: 20.08 },
  "2026–27": { kernel: 4.49, rootfs: 13.3, image: 17.86 },
}

export type Year = keyof typeof imageSizesMiB

/** The rest of each year's column in the write-up's table. */
export const fillStations: Record<Year, { repoUrl?: string; board: string; os: string; software: string; kernel: string; bootsFrom: string }> = {
  "2024–25": { board: "Raspberry Pi 5", os: "Raspberry Pi OS", software: "C++ in Docker", kernel: "Stock", bootsFrom: "NVMe drive on a HAT" },
  "2025–26": {
    repoUrl: "https://github.com/cornellrocketryteam/Software25-26",
    board: "TI SK-AM64B",
    os: "MixOS",
    software: "Rust",
    kernel: "Linux 6.18, own config",
    bootsFrom: "SD card",
  },
  "2026–27": {
    repoUrl: "https://github.com/cornellrocketryteam/Software26-27",
    board: "TI SK-AM64B",
    os: "MixOS",
    software: "Rust",
    kernel: "Linux 7.2, own config",
    bootsFrom: "64 MiB flash",
  },
}

/** The OSPI flash slot the image boots from: maxFitSize in nix/mixos-modules/fill-station-base/fit/build-fit-image.nix. */
export const flashPartitionBytes = 0x37c0000

export const flashPartitionMiB = flashPartitionBytes / 2 ** 20
