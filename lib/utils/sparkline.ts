export function buildSparklinePath(
  data: number[],
  width: number,
  height: number,
  padding = 2
): string {
  if (data.length === 0) return "";

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const stepX = (width - padding * 2) / (data.length - 1);

  const points = data.map((value, index) => {
    const x = padding + index * stepX;
    const y =
      height - padding - ((value - min) / range) * (height - padding * 2);
    return `${x},${y}`;
  });

  return `M ${points.join(" L ")}`;
}

export function buildEquityCurvePath(
  data: number[],
  width: number,
  height: number,
  paddingX = 0,
  paddingY = 20
): { line: string; area: string } {
  if (data.length === 0) return { line: "", area: "" };

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const stepX = (width - paddingX * 2) / (data.length - 1);

  const points = data.map((value, index) => {
    const x = paddingX + index * stepX;
    const y =
      height -
      paddingY -
      ((value - min) / range) * (height - paddingY * 2);
    return { x, y };
  });

  const line = `M ${points.map((p) => `${p.x},${p.y}`).join(" L ")}`;
  const area = `${line} L ${points[points.length - 1].x},${height} L ${points[0].x},${height} Z`;

  return { line, area };
}
