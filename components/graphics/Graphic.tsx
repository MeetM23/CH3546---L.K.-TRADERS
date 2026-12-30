import type { CSSProperties } from "react";
import type { ProductId } from "@/lib/constants";

/** Every drawing in public/graphics, with its proportions. */
const graphics = {
  plotA: ["organic/plot-a", 600, 492],
  plotB: ["organic/plot-b", 460, 621],
  plotC: ["organic/plot-c", 760, 463],
  contoursA: ["curves/contours-a", 600, 492],
  contoursB: ["curves/contours-b", 460, 621],
  contoursC: ["curves/contours-c", 760, 463],
  steps: ["curves/steps", 1000, 244],
  whole: ["grain/whole", 120, 48],
  broken: ["grain/broken", 120, 48],
  black: ["grain/black", 120, 48],
  wholeLarge: ["grain/whole-large", 120, 48],
  brokenLarge: ["grain/broken-large", 120, 48],
  blackLarge: ["grain/black-large", 120, 48],
  paddyEar: ["grain/paddy-ear", 470, 640],
  sack: ["accents/sack", 300, 354],
  kolam: ["accents/kolam", 324, 324],
  fourGrain: ["accents/four-grain", 1, 1],
  terrace: ["patterns/terrace", 1, 1],
  pulli: ["patterns/pulli", 192, 144],
} as const;

export type GraphicName = keyof typeof graphics;

interface GraphicProps {
  name: GraphicName;
  /** Width, place and colour (text-*). Height follows from the proportions. */
  className: string;
}

/**
 * A decorative drawing, painted in the current text colour through a mask so one
 * file serves every background. It holds no meaning: hidden from screen readers
 * and never in the way of a click.
 */
export function Graphic({ name, className }: GraphicProps) {
  const [file, width, height] = graphics[name];
  return (
    <span
      aria-hidden="true"
      className={`graphic ${className}`}
      style={{ "--graphic": `url(/graphics/${file}.svg)`, aspectRatio: `${width} / ${height}` } as CSSProperties}
    />
  );
}

/** Each product has its own drawing of the same grain: whole, snapped, dark. */
export const productGrain: Record<ProductId, GraphicName> = { regular: "whole", broken: "broken", black: "black" };
export const productNumber: Record<ProductId, string> = { regular: "01", broken: "02", black: "03" };

/** The number and grain that identify a product wherever it appears. */
export function ProductMark({ id, className = "" }: { id: ProductId; className?: string }) {
  return (
    <span aria-hidden="true" className={`flex items-center gap-4 ${className}`}>
      <span className="h3 tabular-nums">{productNumber[id]}</span>
      <span className="h-px w-10 bg-current opacity-60" />
      <Graphic name={productGrain[id]} className="w-14" />
    </span>
  );
}
