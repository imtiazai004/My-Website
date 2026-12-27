import { BUSINESS } from '../../config/business';

/** The logo text. The "I" is drawn as an "i" with a round dot, like the dots of the S mark; the text itself still reads "AI". */
export default function BrandWordmark() {
  return (
    <span className="wm">
      <span className="wm-ai">A<span className="wm-i">I</span></span> {BUSINESS.shortName}
    </span>
  );
}
