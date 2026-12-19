// Generated from the full font files in github.com/google/fonts (not the reduced files Google Fonts serves).
// Regenerate rather than edit by hand: packages/wizard/scripts/gen-font-features.py

export type FeatureTag = "smcp" | "c2sc" | "onum" | "lnum" | "tnum" | "pnum" | "frac" | "sups" | "subs" | "zero" | "case" | "liga" | "dlig";

export interface FontFeatures {
  italic: boolean;
  axes: Record<string, [number, number]>;
  glyphs: number;
  features: FeatureTag[];
  stylisticSets: number;
  characterVariants: number;
  codeLigatures: boolean;
  scripts: string[];
}

export const FONT_FEATURES: Record<string, FontFeatures> = {
  "Source Serif 4": {
    "italic": true,
    "axes": {
      "wght": [
        200,
        900
      ],
      "opsz": [
        8,
        60
      ]
    },
    "glyphs": 1463,
    "features": [
      "smcp",
      "c2sc",
      "onum",
      "lnum",
      "tnum",
      "pnum",
      "frac",
      "sups",
      "subs",
      "zero",
      "case",
      "liga"
    ],
    "stylisticSets": 2,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "vietnamese",
      "cyrillic",
      "greek"
    ]
  },
  "Newsreader": {
    "italic": true,
    "axes": {
      "wght": [
        200,
        800
      ],
      "opsz": [
        6,
        72
      ]
    },
    "glyphs": 658,
    "features": [
      "tnum",
      "pnum",
      "sups",
      "case",
      "liga"
    ],
    "stylisticSets": 0,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "vietnamese"
    ]
  },
  "Literata": {
    "italic": true,
    "axes": {
      "opsz": [
        7,
        72
      ],
      "wght": [
        200,
        900
      ]
    },
    "glyphs": 1789,
    "features": [
      "smcp",
      "c2sc",
      "onum",
      "lnum",
      "tnum",
      "pnum",
      "frac",
      "sups",
      "subs",
      "zero",
      "case",
      "liga",
      "dlig"
    ],
    "stylisticSets": 2,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "vietnamese",
      "cyrillic",
      "greek"
    ]
  },
  "Lora": {
    "italic": true,
    "axes": {
      "wght": [
        400,
        700
      ]
    },
    "glyphs": 892,
    "features": [
      "tnum",
      "pnum",
      "frac",
      "sups",
      "case",
      "liga"
    ],
    "stylisticSets": 0,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "vietnamese",
      "cyrillic"
    ]
  },
  "EB Garamond": {
    "italic": true,
    "axes": {
      "wght": [
        400,
        800
      ]
    },
    "glyphs": 3247,
    "features": [
      "smcp",
      "c2sc",
      "onum",
      "lnum",
      "tnum",
      "pnum",
      "frac",
      "sups",
      "subs",
      "case",
      "liga",
      "dlig"
    ],
    "stylisticSets": 7,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "vietnamese",
      "cyrillic",
      "greek"
    ]
  },
  "Crimson Pro": {
    "italic": true,
    "axes": {
      "wght": [
        200,
        900
      ]
    },
    "glyphs": 832,
    "features": [
      "onum",
      "lnum",
      "tnum",
      "pnum",
      "frac",
      "sups",
      "subs",
      "case",
      "liga",
      "dlig"
    ],
    "stylisticSets": 0,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "vietnamese"
    ]
  },
  "Spectral": {
    "italic": true,
    "axes": {},
    "glyphs": 1480,
    "features": [
      "smcp",
      "c2sc",
      "onum",
      "lnum",
      "tnum",
      "pnum",
      "frac",
      "sups",
      "zero",
      "case",
      "liga",
      "dlig"
    ],
    "stylisticSets": 6,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "vietnamese",
      "cyrillic"
    ]
  },
  "Merriweather": {
    "italic": true,
    "axes": {
      "wght": [
        300,
        900
      ],
      "wdth": [
        87,
        112
      ],
      "opsz": [
        18,
        144
      ]
    },
    "glyphs": 2384,
    "features": [
      "smcp",
      "c2sc",
      "onum",
      "lnum",
      "tnum",
      "pnum",
      "frac",
      "sups",
      "subs",
      "zero",
      "case",
      "liga",
      "dlig"
    ],
    "stylisticSets": 4,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "vietnamese",
      "cyrillic"
    ]
  },
  "IBM Plex Serif": {
    "italic": true,
    "axes": {},
    "glyphs": 836,
    "features": [
      "frac",
      "sups",
      "zero",
      "liga"
    ],
    "stylisticSets": 5,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "vietnamese",
      "cyrillic"
    ]
  },
  "Inter": {
    "italic": true,
    "axes": {
      "opsz": [
        14,
        32
      ],
      "wght": [
        100,
        900
      ]
    },
    "glyphs": 2933,
    "features": [
      "tnum",
      "pnum",
      "frac",
      "sups",
      "subs",
      "zero",
      "case",
      "dlig"
    ],
    "stylisticSets": 8,
    "characterVariants": 14,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "vietnamese",
      "cyrillic",
      "greek"
    ]
  },
  "IBM Plex Sans": {
    "italic": true,
    "axes": {
      "wght": [
        100,
        700
      ],
      "wdth": [
        75,
        100
      ]
    },
    "glyphs": 1025,
    "features": [
      "onum",
      "lnum",
      "frac",
      "sups",
      "subs",
      "zero",
      "liga"
    ],
    "stylisticSets": 6,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "vietnamese",
      "cyrillic",
      "greek"
    ]
  },
  "Public Sans": {
    "italic": true,
    "axes": {
      "wght": [
        100,
        900
      ]
    },
    "glyphs": 648,
    "features": [
      "onum",
      "lnum",
      "tnum",
      "pnum",
      "frac",
      "sups",
      "subs",
      "liga"
    ],
    "stylisticSets": 1,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "vietnamese"
    ]
  },
  "Work Sans": {
    "italic": true,
    "axes": {
      "wght": [
        100,
        900
      ]
    },
    "glyphs": 1349,
    "features": [
      "smcp",
      "c2sc",
      "onum",
      "lnum",
      "tnum",
      "pnum",
      "frac",
      "sups",
      "subs",
      "zero",
      "case",
      "liga",
      "dlig"
    ],
    "stylisticSets": 6,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "vietnamese"
    ]
  },
  "DM Sans": {
    "italic": true,
    "axes": {
      "opsz": [
        9,
        40
      ],
      "wght": [
        100,
        1000
      ]
    },
    "glyphs": 486,
    "features": [
      "frac",
      "sups",
      "case",
      "liga"
    ],
    "stylisticSets": 8,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext"
    ]
  },
  "Figtree": {
    "italic": true,
    "axes": {
      "wght": [
        300,
        900
      ]
    },
    "glyphs": 459,
    "features": [
      "tnum",
      "pnum",
      "frac",
      "sups",
      "subs",
      "case"
    ],
    "stylisticSets": 2,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext"
    ]
  },
  "Instrument Sans": {
    "italic": true,
    "axes": {
      "wdth": [
        75,
        100
      ],
      "wght": [
        400,
        700
      ]
    },
    "glyphs": 501,
    "features": [
      "tnum",
      "pnum",
      "case",
      "liga"
    ],
    "stylisticSets": 12,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext"
    ]
  },
  "Atkinson Hyperlegible": {
    "italic": true,
    "axes": {},
    "glyphs": 369,
    "features": [
      "tnum",
      "pnum",
      "frac",
      "sups",
      "case"
    ],
    "stylisticSets": 0,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext"
    ]
  },
  "Manrope": {
    "italic": false,
    "axes": {
      "wght": [
        200,
        800
      ]
    },
    "glyphs": 742,
    "features": [
      "tnum",
      "pnum",
      "frac",
      "sups",
      "subs",
      "case",
      "liga"
    ],
    "stylisticSets": 0,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "vietnamese",
      "cyrillic",
      "greek"
    ]
  },
  "Geist": {
    "italic": true,
    "axes": {
      "wght": [
        100,
        900
      ]
    },
    "glyphs": 975,
    "features": [
      "tnum",
      "pnum",
      "frac",
      "sups",
      "subs",
      "case",
      "liga",
      "dlig"
    ],
    "stylisticSets": 11,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "vietnamese",
      "cyrillic"
    ]
  },
  "Onest": {
    "italic": false,
    "axes": {
      "wght": [
        100,
        900
      ]
    },
    "glyphs": 876,
    "features": [
      "tnum",
      "pnum",
      "sups",
      "case"
    ],
    "stylisticSets": 2,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "vietnamese",
      "cyrillic"
    ]
  },
  "Space Grotesk": {
    "italic": false,
    "axes": {
      "wght": [
        300,
        700
      ]
    },
    "glyphs": 1001,
    "features": [
      "onum",
      "lnum",
      "tnum",
      "pnum",
      "frac",
      "sups",
      "subs",
      "zero",
      "case",
      "liga"
    ],
    "stylisticSets": 5,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "vietnamese"
    ]
  },
  "Fraunces": {
    "italic": true,
    "axes": {
      "opsz": [
        9,
        144
      ],
      "wght": [
        100,
        900
      ],
      "SOFT": [
        0,
        100
      ],
      "WONK": [
        0,
        1
      ]
    },
    "glyphs": 698,
    "features": [
      "case",
      "liga"
    ],
    "stylisticSets": 1,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "vietnamese"
    ]
  },
  "Playfair Display": {
    "italic": true,
    "axes": {
      "wght": [
        400,
        900
      ]
    },
    "glyphs": 1103,
    "features": [
      "smcp",
      "c2sc",
      "onum",
      "lnum",
      "frac",
      "sups",
      "subs",
      "case",
      "liga",
      "dlig"
    ],
    "stylisticSets": 0,
    "characterVariants": 0,
    "codeLigatures": true,
    "scripts": [
      "latin-ext",
      "vietnamese",
      "cyrillic"
    ]
  },
  "Instrument Serif": {
    "italic": true,
    "axes": {},
    "glyphs": 377,
    "features": [
      "case",
      "liga",
      "dlig"
    ],
    "stylisticSets": 1,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext"
    ]
  },
  "DM Serif Display": {
    "italic": true,
    "axes": {},
    "glyphs": 355,
    "features": [
      "frac",
      "sups",
      "liga",
      "dlig"
    ],
    "stylisticSets": 0,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext"
    ]
  },
  "Young Serif": {
    "italic": false,
    "axes": {},
    "glyphs": 644,
    "features": [
      "onum",
      "lnum",
      "tnum",
      "pnum",
      "frac",
      "sups",
      "subs",
      "zero",
      "case",
      "liga",
      "dlig"
    ],
    "stylisticSets": 0,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext"
    ]
  },
  "Bricolage Grotesque": {
    "italic": false,
    "axes": {
      "opsz": [
        12,
        96
      ],
      "wght": [
        200,
        800
      ],
      "wdth": [
        75,
        100
      ]
    },
    "glyphs": 597,
    "features": [
      "onum",
      "lnum",
      "tnum",
      "pnum",
      "frac",
      "sups",
      "subs",
      "case"
    ],
    "stylisticSets": 0,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "vietnamese"
    ]
  },
  "Syne": {
    "italic": false,
    "axes": {
      "wght": [
        400,
        800
      ]
    },
    "glyphs": 711,
    "features": [
      "onum",
      "lnum",
      "tnum",
      "pnum",
      "frac",
      "sups",
      "case",
      "liga",
      "dlig"
    ],
    "stylisticSets": 5,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "greek"
    ]
  },
  "JetBrains Mono": {
    "italic": true,
    "axes": {
      "wght": [
        100,
        800
      ]
    },
    "glyphs": 1179,
    "features": [
      "frac",
      "sups",
      "subs",
      "zero",
      "case"
    ],
    "stylisticSets": 0,
    "characterVariants": 0,
    "codeLigatures": true,
    "scripts": [
      "latin-ext",
      "vietnamese",
      "cyrillic",
      "greek"
    ]
  },
  "IBM Plex Mono": {
    "italic": true,
    "axes": {},
    "glyphs": 1033,
    "features": [
      "frac",
      "sups",
      "zero"
    ],
    "stylisticSets": 5,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "vietnamese",
      "cyrillic"
    ]
  },
  "Fira Code": {
    "italic": false,
    "axes": {
      "wght": [
        300,
        700
      ]
    },
    "glyphs": 1857,
    "features": [
      "onum",
      "tnum",
      "frac",
      "sups",
      "subs",
      "zero",
      "case"
    ],
    "stylisticSets": 8,
    "characterVariants": 0,
    "codeLigatures": true,
    "scripts": [
      "latin-ext",
      "cyrillic",
      "greek"
    ]
  },
  "Geist Mono": {
    "italic": true,
    "axes": {
      "wght": [
        100,
        900
      ]
    },
    "glyphs": 1159,
    "features": [
      "frac",
      "sups",
      "subs",
      "case"
    ],
    "stylisticSets": 10,
    "characterVariants": 0,
    "codeLigatures": true,
    "scripts": [
      "latin-ext",
      "vietnamese",
      "cyrillic"
    ]
  },
  "Source Code Pro": {
    "italic": true,
    "axes": {
      "wght": [
        200,
        900
      ]
    },
    "glyphs": 1568,
    "features": [
      "onum",
      "frac",
      "sups",
      "subs",
      "zero",
      "case"
    ],
    "stylisticSets": 7,
    "characterVariants": 14,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "vietnamese",
      "cyrillic",
      "greek"
    ]
  },
  "Red Hat Mono": {
    "italic": true,
    "axes": {
      "wght": [
        300,
        700
      ]
    },
    "glyphs": 441,
    "features": [
      "frac",
      "sups",
      "subs",
      "zero",
      "case"
    ],
    "stylisticSets": 2,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext"
    ]
  },
  "Martian Mono": {
    "italic": false,
    "axes": {
      "wght": [
        100,
        800
      ],
      "wdth": [
        75,
        112
      ]
    },
    "glyphs": 567,
    "features": [
      "frac",
      "sups",
      "subs",
      "case"
    ],
    "stylisticSets": 0,
    "characterVariants": 2,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "cyrillic"
    ]
  },
  "Space Mono": {
    "italic": true,
    "axes": {},
    "glyphs": 765,
    "features": [
      "onum",
      "frac",
      "sups",
      "subs",
      "case",
      "dlig"
    ],
    "stylisticSets": 2,
    "characterVariants": 0,
    "codeLigatures": false,
    "scripts": [
      "latin-ext",
      "vietnamese"
    ]
  }
};
