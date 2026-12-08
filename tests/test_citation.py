"""CITATION.cff and the GUI's citation text stay in step with the package."""

import re
from pathlib import Path

import magnetics

ROOT = Path(__file__).resolve().parents[1]


def test_citation_cff_version_matches_package():
    cff = (ROOT / "CITATION.cff").read_text()
    match = re.search(r'^version:\s*"?([^"\n]+)"?\s*$', cff, re.MULTILINE)
    assert match, "CITATION.cff has no version field"
    assert match.group(1) == magnetics.__version__
    assert "https://github.com/OpenFUSIONToolkit/Magnetics" in cff


def test_gui_citation_matches_cff_version():
    ts = (ROOT / "gui" / "web" / "src" / "lib" / "citation.ts").read_text()
    assert f'const VERSION = "{magnetics.__version__}";' in ts
