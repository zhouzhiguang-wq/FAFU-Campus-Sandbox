// Control points picked on the project plan and the north-up satellite mosaic.
export const survey = {
  tile: { zoom: 17, x: 108925, y: 55702 },
  controlPoints: [
    { name: '弘毅田径场中心', plan: [622, 639], image: [883, 765] },
    { name: '鹤鸣苑东侧圆形花园', plan: [507, 509], image: [781, 647] },
    { name: '图书馆南侧圆形节点', plan: [619, 499], image: [884, 632] },
    { name: '图书馆东侧圆形节点', plan: [771, 427], image: [1017, 581] },
    { name: '中轴水面西岛', plan: [546, 261], image: [818, 423] },
  ],
  amap: 'https://ditu.amap.com/place/B0FFH9BRU3',
  college: 'https://www.amap.com/place/B0GR3CJ0VR',
  campus: 'https://www.fafu.edu.cn/qsxq/2025/1127/c555a92781/page.htm',
};

function register(points) {
  const centroid = key => [0, 1].map(axis =>
    points.reduce((sum, item) => sum + item[key][axis], 0) / points.length);
  const [u, v] = centroid('plan');
  const [x, y] = centroid('image');
  let norm = 0;
  let cosine = 0;
  let sine = 0;
  for (const { plan: [px, py], image: [ix, iy] } of points) {
    norm += (px - u) ** 2 + (py - v) ** 2;
    cosine += (px - u) * (ix - x) + (py - v) * (iy - y);
    sine += (px - u) * (iy - y) - (py - v) * (ix - x);
  }
  const a = cosine / norm;
  const b = sine / norm;
  const imagePoint = ([px, py]) => [
    x + a * (px - u) - b * (py - v),
    y + b * (px - u) + a * (py - v),
  ];
  const extent = 256 * 2 ** survey.tile.zoom;
  const imagePixelMetres = 40075016.69 * Math.cos(26.0567 * Math.PI / 180) / extent;
  const residuals = points.map(({ plan, image }) => {
    const [ix, iy] = imagePoint(plan);
    return Math.hypot(ix - image[0], iy - image[1]) * imagePixelMetres;
  });
  return {
    metresPerPixel: imagePixelMetres * Math.hypot(a, b),
    rotationDegrees: Math.atan2(b, a) * 180 / Math.PI,
    rmsMetres: Math.sqrt(residuals.reduce((sum, r) => sum + r ** 2, 0) / points.length),
    imagePoint,
  };
}

export const registration = register(survey.controlPoints);
