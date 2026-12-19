import fs from "node:fs";
import sharp from "sharp";
const image = (name, x, y, w, h) =>
  '<image x="' +
  x +
  '" y="' +
  y +
  '" width="' +
  w +
  '" height="' +
  h +
  '" xlink:href="data:image/png;base64,' +
  fs.readFileSync("public/" + name + ".png").toString("base64") +
  '"/>';
function layout(name, w, h, body) {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="' +
    w +
    '" height="' +
    h +
    '" viewBox="0 0 ' +
    w +
    " " +
    h +
    '"><rect width="100%" height="100%" fill="white"/>' +
    body +
    "</svg>";
  fs.writeFileSync("linkedin/" + name + ".svg", svg);
  return sharp(Buffer.from(svg))
    .png()
    .toFile("linkedin/" + name + ".png");
}
layout(
  "profile",
  400,
  400,
  image("cs", -12, 33, 424, 163) +
    '<path d="M50 202H350" stroke="#c4cfd7" stroke-width="2"/>' +
    image("ras", 47, 234, 306, 113),
);
const tracks = Array.from({ length: 7 }, (_, i) => {
  const end = 245 + i * 22,
    y = 36 + i * 20;
  return (
    '<path d="M0 ' +
    (y + 65) +
    "h" +
    (end - 150) +
    'l65 -65h85" fill="none" stroke="#4689b2" stroke-width="1.4"/><circle cx="' +
    end +
    '" cy="' +
    y +
    '" r="4.2" stroke="#67bce4" stroke-width="1.8" fill="#032e4b"/>'
  );
}).join("");
layout(
  "cover",
  1512,
  256,
  `
<path d="M0 0H992L932 256H0Z" fill="#032e4b"/>
<path d="M984 0H994L934 256H924Z" fill="#00a2df"/>
<g opacity=".62">${tracks}</g>
<g font-family="Helvetica Neue, Arial, sans-serif">
<text x="416" y="83" font-size="21" font-weight="bold" letter-spacing="3.6" fill="#89d6ff">IEEE CS/RAS</text>
<text x="413" y="144" font-size="47" font-weight="bold" fill="white" letter-spacing="-1">Rwanda Joint Chapter</text>
<text x="416" y="188" font-size="23" fill="white">csras.ieeerwanda.org</text>
</g>
${image("cs", 983, 78, 260, 100)}
<path d="M1245 91V165" stroke="#bdcbd5" stroke-width="1.5"/>
${image("ras", 1267, 91, 200, 74)}`,
);
