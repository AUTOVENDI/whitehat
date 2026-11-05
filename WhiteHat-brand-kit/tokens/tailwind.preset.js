// Load whitehat-tokens.css first, then add this file to presets in tailwind.config.js.
module.exports = {
  "theme": {
    "extend": {
      "colors": {
        "wh": {
          "brand-black": "var(--brand-black)",
          "brand-white": "var(--brand-white)",
          "grey-900": "var(--grey-900)",
          "grey-800": "var(--grey-800)",
          "grey-600": "var(--grey-600)",
          "grey-400": "var(--grey-400)",
          "grey-200": "var(--grey-200)",
          "grey-100": "var(--grey-100)",
          "surface": "var(--surface)",
          "surface-raised": "var(--surface-raised)",
          "surface-sunken": "var(--surface-sunken)",
          "ink": "var(--ink)",
          "ink-soft": "var(--ink-soft)",
          "line": "var(--line)",
          "line-strong": "var(--line-strong)",
          "accent": "var(--accent)",
          "accent-hover": "var(--accent-hover)",
          "on-accent": "var(--on-accent)",
          "trace": "var(--trace)",
          "focus": "var(--focus)",
          "pass": "var(--pass)",
          "fault": "var(--fault)"
        }
      },
      "spacing": {
        "wh-1": "4px",
        "wh-2": "8px",
        "wh-3": "12px",
        "wh-4": "16px",
        "wh-5": "24px",
        "wh-6": "32px",
        "wh-7": "48px",
        "wh-8": "64px",
        "wh-9": "96px",
        "wh-10": "128px"
      },
      "fontFamily": {
        "display": [
          "Archivo Expanded",
          "Archivo",
          "Arial",
          "sans-serif"
        ],
        "text": [
          "Archivo",
          "Arial",
          "sans-serif"
        ],
        "legend": [
          "B612",
          "Archivo",
          "Arial",
          "sans-serif"
        ],
        "mono": [
          "B612 Mono",
          "Consolas",
          "monospace"
        ]
      },
      "fontSize": {
        "display-xl": [
          "96px",
          {
            "lineHeight": "0.98",
            "fontWeight": "650",
            "letterSpacing": "-0.022em"
          }
        ],
        "display-l": [
          "72px",
          {
            "lineHeight": "1.0",
            "fontWeight": "650",
            "letterSpacing": "-0.022em"
          }
        ],
        "heading-1": [
          "48px",
          {
            "lineHeight": "1.06",
            "fontWeight": "650",
            "letterSpacing": "-0.018em"
          }
        ],
        "heading-2": [
          "36px",
          {
            "lineHeight": "1.12",
            "fontWeight": "650",
            "letterSpacing": "-0.015em"
          }
        ],
        "heading-3": [
          "24px",
          {
            "lineHeight": "1.25",
            "fontWeight": "600",
            "letterSpacing": "-0.008em"
          }
        ],
        "lead": [
          "21px",
          {
            "lineHeight": "1.45",
            "fontWeight": "400"
          }
        ],
        "body": [
          "17px",
          {
            "lineHeight": "1.55",
            "fontWeight": "400"
          }
        ],
        "small": [
          "14px",
          {
            "lineHeight": "1.5",
            "fontWeight": "400"
          }
        ],
        "button": [
          "16px",
          {
            "lineHeight": "1.2",
            "fontWeight": "600"
          }
        ],
        "legend": [
          "13px",
          {
            "lineHeight": "1.4",
            "fontWeight": "400"
          }
        ],
        "legend-small": [
          "12px",
          {
            "lineHeight": "1.4",
            "fontWeight": "400"
          }
        ],
        "log": [
          "13px",
          {
            "lineHeight": "1.5",
            "fontWeight": "400"
          }
        ]
      }
    }
  }
};
