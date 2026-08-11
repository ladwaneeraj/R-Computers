/**
 * Central index of hardware artwork. Every visual on the site resolves
 * through this file, so swapping any render for a real product photograph
 * later means changing one line here (drop the photo in src/assets and
 * update the import — nothing else moves).
 */
import motherboard from "@/assets/hardware/motherboard.svg";
import gpu from "@/assets/hardware/gpu.svg";
import cpu from "@/assets/hardware/cpu.svg";
import ram from "@/assets/hardware/ram.svg";
import ssd from "@/assets/hardware/ssd.svg";
import fan from "@/assets/hardware/fan.svg";
import psu from "@/assets/hardware/psu.svg";
import pcCase from "@/assets/hardware/case.svg";
import desktop from "@/assets/hardware/desktop.svg";
import laptop from "@/assets/hardware/laptop.svg";
import printer from "@/assets/hardware/printer.svg";
import cctv from "@/assets/hardware/cctv.svg";
import router from "@/assets/hardware/router.svg";
import accessories from "@/assets/hardware/accessories.svg";

export const hw = {
  motherboard: { src: motherboard.src, alt: "Motherboard with CPU socket, VRM heatsinks, RAM and PCIe slots" },
  gpu: { src: gpu.src, alt: "Triple-fan graphics card with backplate and RGB accent" },
  cpu: { src: cpu.src, alt: "Desktop processor with metal heat spreader" },
  ram: { src: ram.src, alt: "DDR5 memory module with heat spreader and light bar" },
  ssd: { src: ssd.src, alt: "NVMe M.2 solid state drive" },
  fan: { src: fan.src, alt: "PC cooling fan with LED ring" },
  psu: { src: psu.src, alt: "Fully modular 80 Plus Gold power supply" },
  case: { src: pcCase.src, alt: "PC tower cabinet with tempered glass side panel" },
  desktop: { src: desktop.src, alt: "Desktop computer setup with monitor, tower and keyboard" },
  laptop: { src: laptop.src, alt: "Premium laptop with backlit keyboard" },
  printer: { src: printer.src, alt: "Modern office printer printing a document" },
  cctv: { src: cctv.src, alt: "Professional 4K CCTV bullet camera with IR night vision" },
  router: { src: router.src, alt: "Wi-Fi 6 router with four antennas" },
  accessories: { src: accessories.src, alt: "Mechanical keyboard and gaming mouse" },
} as const;

export type HardwareKey = keyof typeof hw;
