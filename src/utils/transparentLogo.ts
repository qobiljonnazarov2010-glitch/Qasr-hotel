/**
 * Removes the flat white studio backdrop (and enclosed Q/A/R counter holes)
 * from the QASR neon logo while preserving the bright inner neon filament inside
 * the crimson letter strokes.
 */
export function processQasrLogoToTransparent(src: string): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || img.width;
        canvas.height = img.naturalHeight || img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(src);
          return;
        }
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const { data, width, height } = imageData;

        // Helper: pixel is part of the crimson/magenta letter stroke
        const isCrimson = (idx: number): boolean => {
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          return r - g > 28;
        };

        // Helper: pixel is neutral white/light-gray backdrop (not neon crimson)
        const isNeutralLight = (idx: number): boolean => {
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const spread = Math.max(r, g, b) - Math.min(r, g, b);
          return r > 225 && g > 225 && b > 225 && spread < 18;
        };

        // Distance check: a neutral-white pixel that is > 4px away from crimson in all 4 directions
        // is guaranteed to be outside the narrow 2-3px inner neon filament!
        const hasCrimsonWithin = (x: number, y: number, radius: number): boolean => {
          const x0 = Math.max(0, x - radius);
          const x1 = Math.min(width - 1, x + radius);
          const y0 = Math.max(0, y - radius);
          const y1 = Math.min(height - 1, y + radius);
          for (let yy = y0; yy <= y1; yy += 2) {
            for (let xx = x0; xx <= x1; xx += 2) {
              const idx = (yy * width + xx) * 4;
              if (isCrimson(idx)) return true;
            }
          }
          return false;
        };

        // Flood fill from edges and also clear large neutral areas inside Q/A/R holes
        const visited = new Uint8Array(width * height);
        const queue = new Int32Array(width * height);
        let head = 0;
        let tail = 0;

        const enqueue = (x: number, y: number) => {
          const p = y * width + x;
          if (visited[p]) return;
          const idx = p * 4;
          if (!isNeutralLight(idx)) return;
          visited[p] = 1;
          queue[tail++] = p;
        };

        // Seed border pixels
        for (let x = 0; x < width; x++) {
          enqueue(x, 0);
          enqueue(x, height - 1);
        }
        for (let y = 0; y < height; y++) {
          enqueue(0, y);
          enqueue(width - 1, y);
        }

        // Also seed deep neutral-white centers (inside Q, A, R counters)
        for (let y = 8; y < height - 8; y += 6) {
          for (let x = 8; x < width - 8; x += 6) {
            const p = y * width + x;
            if (!visited[p] && isNeutralLight(p * 4) && !hasCrimsonWithin(x, y, 10)) {
              enqueue(x, y);
            }
          }
        }

        while (head < tail) {
          const p = queue[head++];
          const x = p % width;
          const y = (p - x) / width;
          data[p * 4 + 3] = 0;

          if (x > 0) enqueue(x - 1, y);
          if (x < width - 1) enqueue(x + 1, y);
          if (y > 0) enqueue(x, y - 1);
          if (y < height - 1) enqueue(x, y + 1);
        }

        // Soften 1px anti-aliased fringe adjacent to transparent pixels
        for (let y = 1; y < height - 1; y++) {
          for (let x = 1; x < width - 1; x++) {
            const p = y * width + x;
            if (visited[p]) continue;
            const idx = p * 4;
            const touchesBg =
              visited[p - 1] || visited[p + 1] || visited[p - width] || visited[p + width];
            if (touchesBg && isNeutralLight(idx)) {
              data[idx + 3] = 0;
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);
        resolve(canvas.toDataURL('image/png'));
      } catch {
        resolve(src);
      }
    };
    img.onerror = () => resolve(src);
    img.src = src;
  });
}
