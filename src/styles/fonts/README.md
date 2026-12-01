# Lexin Headline

Condensed instance of Noto Serif (SIL Open Font License 1.1, see `OFL-NotoSerif.txt`).
Used by the paper theme as the free stand-in for WSJ's Escrow Condensed.

Why Noto Serif and not Noto Serif Display: the text cut has thicker hairlines and lower stroke
contrast, so it stays readable at 19-50px (Bryan's readability note, 1 Dec 2026). Same Noto family.

Built from `google/fonts` `ofl/notoserif/NotoSerif[wdth,wght].ttf` (and the Italic) with fontTools 4.55.3:

    fonttools varLib.instancer 'NotoSerif[wdth,wght].ttf' wdth=75 wght=500:800 -o inst.ttf
    pyftsubset inst.ttf --unicodes='U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD' --layout-features='*' --flavor=woff2 --output-file=lexin-headline.woff2

Why a baked instance: the views set type with the `font` shorthand, which resets `font-stretch` and
`font-variation-settings`, so a variable width axis set in CSS is lost. Width 75 is in the file.
