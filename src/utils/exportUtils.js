import { toPng } from 'html-to-image';

export const exportToJSON = (mapData) => {
  try {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(mapData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${mapData.title.toLowerCase().replace(/\s+/g, '_')}_mindmap.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  } catch (e) {
    console.error('Export JSON failed:', e);
    alert('Could not export map to JSON format.');
  }
};

export const exportToPNG = async (elementId, title = 'mindmap') => {
  const node = document.getElementById(elementId);
  if (!node) {
    alert('Canvas element not found for export.');
    return;
  }

  try {
    const dataUrl = await toPng(node, {
      cacheBust: true,
      backgroundColor: '#ffffff',
      quality: 0.95,
      pixelRatio: 2,
    });
    
    const link = document.createElement('a');
    link.download = `${title.toLowerCase().replace(/\s+/g, '_')}_mindmap.png`;
    link.href = dataUrl;
    link.click();
  } catch (err) {
    console.error('PNG export failed:', err);
    alert('Failed to generate PNG image. Please try again.');
  }
};

export const importFromJSON = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (!parsed.nodes || !Array.isArray(parsed.nodes)) {
          throw new Error('Invalid mind map JSON format: missing nodes array.');
        }
        resolve(parsed);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = (error) => reject(error);
    reader.readAsText(file);
  });
};
