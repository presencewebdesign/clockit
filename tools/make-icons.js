const previews = document.getElementById('previews');

const ACCENT = '#0B5CAD';
const WHITE = '#FFFFFF';
const BACKGROUND = '#F7F8FA';
const TEXT = '#14181F';
// The same units as icons/favicon.svg
const ICON_UNITS = 64;
const CORNER_RADIUS = 14;

// The clock stays inside the central safe circle that Android may crop to
function drawIcon(context, x, y, size, cornerRadius) {
  context.save();
  context.translate(x, y);
  context.scale(size / ICON_UNITS, size / ICON_UNITS);

  context.fillStyle = ACCENT;
  context.beginPath();
  context.roundRect(0, 0, ICON_UNITS, ICON_UNITS, cornerRadius);
  context.fill();

  context.fillStyle = WHITE;
  context.beginPath();
  context.arc(32, 32, 24, 0, 2 * Math.PI);
  context.fill();

  context.strokeStyle = ACCENT;
  context.lineWidth = 7;
  context.lineCap = 'round';
  context.lineJoin = 'round';
  context.beginPath();
  context.moveTo(32, 16);
  context.lineTo(32, 32);
  context.lineTo(43, 32);
  context.stroke();

  context.restore();
}

function drawLinkPreview(context) {
  context.fillStyle = BACKGROUND;
  context.fillRect(0, 0, 1200, 630);
  drawIcon(context, 490, 90, 220, CORNER_RADIUS);

  context.textAlign = 'center';
  context.fillStyle = ACCENT;
  context.font = 'bold 112px system-ui, sans-serif';
  context.fillText('Clock It', 600, 444);
  context.fillStyle = TEXT;
  context.font = '44px system-ui, sans-serif';
  context.fillText('The time and date anywhere in the world', 600, 530, 1000);
}

const images = [
  { name: 'favicon-32.png', width: 32, height: 32, draw: (context) => drawIcon(context, 0, 0, 32, CORNER_RADIUS) },
  { name: 'apple-touch-icon.png', width: 180, height: 180, draw: (context) => drawIcon(context, 0, 0, 180, 0) },
  { name: 'icon-192.png', width: 192, height: 192, draw: (context) => drawIcon(context, 0, 0, 192, 0) },
  { name: 'icon-512.png', width: 512, height: 512, draw: (context) => drawIcon(context, 0, 0, 512, 0) },
  { name: 'link-preview.png', width: 1200, height: 630, draw: drawLinkPreview }
];

images.forEach(({ name, width, height, draw }) => {
  const figure = document.createElement('figure');
  const caption = document.createElement('figcaption');
  const canvas = document.createElement('canvas');
  const link = document.createElement('a');

  caption.textContent = `${name}, ${width} × ${height}`;
  canvas.width = width;
  canvas.height = height;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', `Preview of ${name}`);
  draw(canvas.getContext('2d'));
  link.href = canvas.toDataURL('image/png');
  link.download = name;
  link.textContent = `Download ${name}`;

  figure.append(caption, canvas, document.createElement('br'), link);
  previews.append(figure);
});