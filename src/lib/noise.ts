export function createNoise(size = 256, density = 0.05, opacity = 0.1) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;

  const ctx = canvas.getContext("2d")!;
  const image = ctx.createImageData(size, size);

  for (let i = 3; i < image.data.length; i += 4) {
    if (Math.random() < density) image.data[i] = Math.round(opacity * 255);
  }

  ctx.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

export const noiseUrl = createNoise()