import { Fragment } from "react";

const BRAND = "Beat Encoder Utilities";

/** Renders `text` with every mention of the product name emphasized. */
export function BrandText({ text }: { text: string }) {
  if (!text.includes(BRAND)) return text;
  const parts = text.split(BRAND);
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <strong className="font-semibold text-paper">{BRAND}</strong>
          )}
          {part}
        </Fragment>
      ))}
    </>
  );
}
