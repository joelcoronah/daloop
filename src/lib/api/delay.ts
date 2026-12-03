/** Demora breve para que la interfaz muestre carga, como lo haría una API real. */
export function delay(ms = 380): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
