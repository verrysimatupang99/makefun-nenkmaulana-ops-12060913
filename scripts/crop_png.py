#!/usr/bin/env python3
import sys
from pathlib import Path
from PIL import Image


def main() -> int:
    if len(sys.argv) != 5:
        print('usage: crop_png.py <in.png> <out.png> <width> <height>', file=sys.stderr)
        return 2
    src, dst, width, height = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
    im = Image.open(src).convert('RGB')
    if im.width < width or im.height < height:
        raise SystemExit(f'capture too small: {im.width}x{im.height}, need {width}x{height}')
    cropped = im.crop((0, 0, width, height))
    cropped.save(dst, optimize=True, compress_level=9)
    print(f'{dst}: {cropped.width}x{cropped.height}, {Path(dst).stat().st_size} bytes')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
