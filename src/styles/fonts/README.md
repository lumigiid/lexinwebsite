# Lexin Headline

Condensed instance of Noto Serif Display (SIL Open Font License 1.1, see `OFL-NotoSerifDisplay.txt`).
Used by the paper theme as the free stand-in for WSJ's Escrow Condensed.

Built from `google/fonts` `ofl/notoserifdisplay/NotoSerifDisplay[wdth,wght].ttf` (and the Italic) with fontTools 4.55.3:

    fonttools varLib.instancer 'NotoSerifDisplay[wdth,wght].ttf' wdth=70 wght=500:800 -o inst.ttf
    pyftsubset inst.ttf --unicodes='U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD' --layout-features='*' --flavor=woff2 --output-file=lexin-headline.woff2

Why a baked instance: the views set type with the `font` shorthand, which resets `font-stretch` and
`font-variation-settings`, so a variable width axis set in CSS is lost. Width 70 is in the file.
