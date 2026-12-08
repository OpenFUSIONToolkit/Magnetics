// How to cite Magnetics, shown in the header gear menu (SettingsMenu).
// Keep in sync with CITATION.cff at the repo root (authors, title, version).

const AUTHORS = [
  "M. Pharr",
  "D. Burgess",
  "M. Fairborn",
  "E. Bursch",
  "P. Lunia",
  "N. Logan",
  "S. Guizzo",
  "M. Lu",
  "S. Freiberger",
  "O. Teslia",
  "J. D. Suh",
  "V. Weber",
  "A. Lachmann",
  "K. Syed",
  "J. Chiriboga",
];
const TITLE = "Magnetics: 3D magnetic-sensor analysis of tokamak MHD instabilities";
const VERSION = "0.1.0";
const URL = "https://github.com/OpenFUSIONToolkit/Magnetics";

export const CITATION_TEXT = `${AUTHORS.join(", ")}, "${TITLE}," version ${VERSION}, ${URL}`;

export const CITATION_BIBTEX = `@software{magnetics,
  author  = {${AUTHORS.join(" and ")}},
  title   = {{${TITLE}}},
  version = {${VERSION}},
  url     = {${URL}},
}`;
