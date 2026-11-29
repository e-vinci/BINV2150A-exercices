const pad = (n: number) => String(n).padStart(2, "0");

// tenths = nombre de dixièmes de seconde écoulés
export const formatTime = (tenths: number) => {
  const minutes = Math.floor(tenths / 600);       // 600 dixièmes = 1 minute
  const seconds = Math.floor((tenths % 600) / 10);
  const rest = tenths % 10;
  return `${pad(minutes)}:${pad(seconds)}:${rest}`;
};