#!/usr/bin/env python3
"""Generate Part 4 of The Life of Barack Hussein Obama II Audiobook using Kokoro TTS (af_nicole)."""

import sys
from generate_audiobook import main

if __name__ == "__main__":
    sys.exit(main(["--part", "4", *sys.argv[1:]]))
