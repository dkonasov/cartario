import { css, html, LitElement } from "lit";
import { customElement, property } from "lit/decorators.js";

const UNITLESS = /^\d*\.?\d+$/;

@customElement("cartario-text-skeleton")
export class CartarioTextSkeleton extends LitElement {
  /** Line height: unitless multiplier of font size (e.g. "1.5") or any CSS length (e.g. "24px"). */
  @property({ type: String, attribute: "line-height" }) lineHeight = "1.2";

  /** Any CSS length. */
  @property({ type: String, attribute: "font-size" }) fontSize = "1rem";

  /** Width in characters (`ch` units of the given font size). */
  @property({ type: Number }) width = 20;

  /** Any CSS border-radius value. */
  @property({ type: String, attribute: "border-radius" }) borderRadius = "0";

  static styles = css`
    :host {
      display: block;
      max-width: 100%;
    }

    .line {
      display: flex;
      align-items: center;
      width: calc(var(--skeleton-width) * 1ch);
      max-width: 100%;
      height: var(--skeleton-line-height);
      font-size: var(--skeleton-font-size);
    }

    .bar {
      width: 100%;
      height: var(--skeleton-font-size);
      border-radius: var(--skeleton-radius);
      background-color: #e5e5e5;
      background-image: linear-gradient(
        90deg,
        transparent 0%,
        rgb(255 255 255 / 0.6) 50%,
        transparent 100%
      );
      background-repeat: no-repeat;
      background-size: 50% 100%;
      background-position: -100% 0;
      animation: shimmer 1.4s ease-in-out infinite;
    }

    @keyframes shimmer {
      to {
        background-position: 200% 0;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .bar {
        animation: none;
      }
    }
  `;

  private get resolvedLineHeight() {
    const value = this.lineHeight.trim();
    return UNITLESS.test(value) ? `calc(${this.fontSize} * ${value})` : value;
  }

  render() {
    const style = [
      `--skeleton-width:${this.width}`,
      `--skeleton-font-size:${this.fontSize}`,
      `--skeleton-line-height:${this.resolvedLineHeight}`,
      `--skeleton-radius:${this.borderRadius}`,
    ].join(";");
    return html`<div class="line" style=${style} role="presentation" aria-hidden="true">
      <div class="bar"></div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "cartario-text-skeleton": CartarioTextSkeleton;
  }
}
