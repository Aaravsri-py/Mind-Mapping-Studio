const STORAGE_KEY = 'mind_mapping_studio_projects';

export const getSavedMaps = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Failed to load mind maps from localStorage:', e);
    return [];
  }
};

export const getMapById = (id) => {
  const maps = getSavedMaps();
  return maps.find(m => m.id === id) || null;
};

export const saveMapToStorage = (mapData) => {
  try {
    const maps = getSavedMaps();
    const existingIndex = maps.findIndex(m => m.id === mapData.id);
    const updatedMap = {
      ...mapData,
      updatedAt: new Date().toISOString(),
      nodeCount: mapData.nodes ? mapData.nodes.length : 0,
    };

    if (existingIndex >= 0) {
      maps[existingIndex] = updatedMap;
    } else {
      updatedMap.createdAt = new Date().toISOString();
      maps.unshift(updatedMap);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(maps));
    return updatedMap;
  } catch (e) {
    console.error('Failed to save mind map:', e);
    return null;
  }
};

export const deleteMapFromStorage = (id) => {
  try {
    const maps = getSavedMaps().filter(m => m.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(maps));
    return true;
  } catch (e) {
    console.error('Failed to delete map:', e);
    return false;
  }
};

export const duplicateMapInStorage = (id) => {
  const original = getMapById(id);
  if (!original) return null;

  const copy = {
    ...original,
    id: 'map_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
    title: `${original.title} (Copy)`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  saveMapToStorage(copy);
  return copy;
};
