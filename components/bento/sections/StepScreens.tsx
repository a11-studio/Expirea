import { Check, Clock, Leaf, Smartphone } from "lucide-react";
import type { ReactNode } from "react";

// The app's UI, drawn over the real footage of the hand and the pack. Each
// layer is laid out in the phone's own points (402 wide; the footage crop is
// 402 × 586) and scaled to the card by its parent. `beat` steps the layer
// through what happens on it: 0 waiting, 1 working, 2 the result.

export type Beat = 0 | 1 | 2;

const PRODUCT = "Veganer Oat Drink";
const THUMB = "/steps/product.jpg";

/** A result card in the app's style: picture or icon, a line and a note. */
function ResultCard({
  lead,
  title,
  note,
  on,
}: {
  lead: ReactNode;
  title: string;
  note: string;
  on: boolean;
}) {
  return (
    <div className="xr-ui-card" data-on={on || undefined}>
      <span className="xr-ui-card-lead">{lead}</span>
      <span className="xr-ui-card-text">
        <b>{title}</b>
        <span>{note}</span>
      </span>
      <span className="xr-ui-card-check">
        <Check size={16} strokeWidth={3} />
      </span>
    </div>
  );
}

/** 1. The viewfinder on the pack, a line reading it, the name found. */
export function ScanLayer({ beat }: { beat: Beat }) {
  return (
    <div className="xr-ui xr-ui--scan" data-beat={beat}>
      <span className="xr-ui-finder" />
      <span className="xr-ui-sweep" />
      <ResultCard
        on={beat === 2}
        lead={
          // eslint-disable-next-line @next/next/no-img-element
          <img src={THUMB} alt="" />
        }
        title={PRODUCT}
        note="Product found"
      />
    </div>
  );
}

/** 2. A ring on the printed date as it is read; its tag turns to the date. */
export function DateLayer({ beat }: { beat: Beat }) {
  return (
    <div className="xr-ui xr-ui--date" data-beat={beat}>
      <span className="xr-ui-ring">
        <span className="xr-ui-ring-tag">
          <Check size={13} strokeWidth={3} />
          11 Feb 2027
        </span>
      </span>
    </div>
  );
}

/**
 * 3. The scan's result screen (from Figma): one card over the blurred
 * camera with what was read and how fresh it is, then Save product pressed.
 * beat 1 the card, beat 2 saved.
 */
export function ResultLayer({ beat }: { beat: Beat }) {
  return (
    <div className="xr-ui xr-ui--result" data-beat={beat}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="xr-ui-backdrop" src="/steps/result-bg.jpg" alt="" />

      <div className="xr-ui-result">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="xr-ui-photo" src={THUMB} alt="" />
        <p className="xr-ui-name">{PRODUCT}</p>

        <div className="xr-ui-box xr-ui-fresh">
          <span className="xr-ui-label">
            <Leaf size={16} strokeWidth={1.8} />
            Freshness
          </span>
          <span className="xr-ui-scale">
            <span className="xr-ui-knob" />
          </span>
          <span className="xr-ui-legend">
            <span>New</span>
            <span>Fresh</span>
            <span>Expired</span>
          </span>
        </div>

        <div className="xr-ui-box xr-ui-expiry">
          <span className="xr-ui-label">
            <Clock size={16} strokeWidth={1.8} />
            Expiration
          </span>
          <b>11 February 2027</b>
        </div>

        <span className="xr-ui-retake">
          <Smartphone size={17} strokeWidth={2} />
          Retake
        </span>
      </div>

      <span className="xr-ui-save">
        <span className="xr-ui-save-label">Save product</span>
        <span className="xr-ui-save-done">
          <Check size={18} strokeWidth={3} />
          Saved
        </span>
      </span>
      <span className="xr-ui-remove">Remove</span>
    </div>
  );
}
