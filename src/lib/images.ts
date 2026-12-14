/** Lado mayor y calidad de las fotos guardadas: unos 100 KB por foto, para que quepan en localStorage. */
const MAX_SIDE = 1000;
const JPEG_QUALITY = 0.8;
const MAX_INPUT_BYTES = 25 * 1024 * 1024;

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("No pudimos leer esa foto. Prueba con otra."));
    };
    image.src = url;
  });
}

/**
 * Reduce una foto del teléfono y la devuelve como data URL JPEG.
 *
 * API REAL: cuando exista el backend, aquí se sube el archivo reducido
 * y se devuelve la URL que responda el servidor.
 */
export async function photoToDataUrl(file: File): Promise<string> {
  // Algunos Android dejan `type` vacío para HEIC: se intenta igual y, si no se puede leer, falla abajo.
  if (file.type && !file.type.startsWith("image/")) {
    throw new Error("Ese archivo no es una foto.");
  }
  if (file.size > MAX_INPUT_BYTES) {
    throw new Error("Esa foto pesa demasiado. Prueba con otra.");
  }

  const image = await loadImage(file);
  const longest = Math.max(image.naturalWidth, image.naturalHeight);
  if (!longest) throw new Error("No pudimos leer esa foto. Prueba con otra.");

  const scale = Math.min(1, MAX_SIDE / longest);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.naturalWidth * scale);
  canvas.height = Math.round(image.naturalHeight * scale);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Tu navegador no pudo preparar la foto.");
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", JPEG_QUALITY);
}
