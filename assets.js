const assets = [
  { 
    path: '/cubey websimbg.png', 
    title: 'pastel_waves', 
    description: 'An abstract image featuring pastel-colored bands', 
    creator: 'CubeyCreator' 
  },
  { 
    path: '/Variant=Dark(1).png', 
    title: 'pastel_w', 
    description: 'A stylized letter W composed of pastel-colored ribbons' 
  },
  { 
    path: '/New_Project_5.png', 
    title: 'pastel_brain', 
    description: 'A stylized image of a brain in pastel colors' 
  },
  { 
    path: '/vday badge.png', 
    title: 'vday_badge', 
    description: 'A pixel art image of a stylized cartoonish face',
    creator: 'SLAY'
  },
  { 
    path: '/webplanet.png', 
    title: 'pastel_w', 
    description: 'A pastel-colored letter W inside a circle' 
  },
  { 
    path: '/logo_square_dark@1024.png', 
    title: 'pastel_w_logo', 
    description: 'A logo featuring the letter W in pastel colors' 
  },
  { 
    path: '/favicon drawn.png', 
    title: 'pastel_spiral_circle', 
    description: 'A circle divided into pastel-colored sections' 
  },
  { 
    path: '/connected worlds.png', 
    title: 'connected_worlds', 
    description: 'A stylized Earth with global connectivity' 
  },
  { 
    path: '/darkcircle.png', 
    title: 'pastel_w', 
    description: 'A stylized letter W with curved shapes' 
  },
  { 
    path: '/Workmark.png', 
    title: 'websim', 
    description: 'Websim logo in pastel colors' 
  },
  { 
    path: '/Rectangle 1.png', 
    title: 'pastel_triangles', 
    description: 'Six triangles in a radial pattern' 
  },
  { 
    path: '/Variant=Dark.png', 
    title: 'websim', 
    description: 'Websim logo in playful pastel colors' 
  },
  { 
    path: '/physbadge.png', 
    title: 'pastel_w_logo', 
    description: 'A stylized lowercase w with circles' 
  },
  { 
    path: '/transw.png', 
    title: 'trans_w', 
    description: 'Transgender pride flag W' 
  },
  { 
    path: '/webuwu.png', 
    title: 'uwu_pastel', 
    description: 'Stylized uwu text in pastel colors' 
  },
  { 
    path: '/Rectangle 3.png', 
    title: 'pastel_hexagon', 
    description: 'Hexagon formed by pastel-colored triangles' 
  },
  { 
    path: '/long dark.png', 
    title: 'websim_logo', 
    description: 'Websim logo on dark background' 
  },
  { 
    path: '/Websimflag.png', 
    title: 'pastel_flag', 
    description: 'Flag with horizontal pastel bands' 
  },
  { 
    path: '/webplanet banner.png', 
    title: 'webplanet_banner', 
    description: 'Webplanet banner with W emblem' 
  },
  { 
    path: '/webgradient.grd', 
    title: 'websim_gradient', 
    description: 'Gradient file using Websim pastel colors' 
  }
];

function createAssetCard(asset) {
  const card = document.createElement('div');
  card.classList.add('asset-card');

  const img = document.createElement('img');
  img.src = asset.path;
  img.alt = asset.title;

  const infoDiv = document.createElement('div');
  infoDiv.classList.add('asset-info');

  const titleEl = document.createElement('div');
  titleEl.classList.add('asset-title');
  titleEl.textContent = asset.title;

  const descEl = document.createElement('div');
  descEl.classList.add('asset-description');
  descEl.textContent = asset.description;

  // Add creator attribution if available
  if (asset.creator) {
    const creatorEl = document.createElement('div');
    creatorEl.classList.add('asset-creator');
    creatorEl.textContent = `Created by: ${asset.creator}`;
    infoDiv.appendChild(creatorEl);
  }

  const downloadBtn = document.createElement('button');
  downloadBtn.classList.add('download-btn');
  downloadBtn.textContent = 'Download';
  downloadBtn.addEventListener('click', () => downloadAsset(asset.path));

  infoDiv.appendChild(titleEl);
  infoDiv.appendChild(descEl);
  infoDiv.appendChild(downloadBtn);

  card.appendChild(img);
  card.appendChild(infoDiv);

  return card;
}

async function downloadAsset(path) {
  const response = await fetch(path);
  const blob = await response.blob();
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = path.split('/').pop();
  link.click();
  URL.revokeObjectURL(link.href);
}

function renderAssets() {
  const gallery = document.getElementById('assetGallery');
  assets.forEach(asset => {
    const assetCard = createAssetCard(asset);
    gallery.appendChild(assetCard);
  });
}

async function downloadAllAssets() {
  // Create a new JSZip instance
  const zip = new JSZip();

  // Fetch and add each asset to the zip
  const assetPromises = assets.map(async (asset) => {
    const response = await fetch(asset.path);
    const blob = await response.blob();
    zip.file(asset.path.split('/').pop(), blob);
  });

  // Wait for all assets to be added to the zip
  await Promise.all(assetPromises);

  // Generate the zip file
  const zipBlob = await zip.generateAsync({ type: 'blob' });

  // Create a download link for the zip
  const link = document.createElement('a');
  link.href = URL.createObjectURL(zipBlob);
  link.download = 'websim_assets.zip';
  link.click();
  URL.revokeObjectURL(link.href);
}

document.addEventListener('DOMContentLoaded', () => {
  renderAssets();
  
  const downloadAllBtn = document.getElementById('downloadAll');
  downloadAllBtn.addEventListener('click', downloadAllAssets);
});