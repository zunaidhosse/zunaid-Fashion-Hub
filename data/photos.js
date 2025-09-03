// This file now imports and combines photo data from categorized files.
// The original large 'photos' array has been moved and split into the '/data/photo-data' directory.

import { casualPhotos } from './photo-data/casual.js';
import { formalPhotos } from './photo-data/formal.js';
import { streetwearPhotos } from './photo-data/streetwear.js';

export const photos = [
    ...casualPhotos,
    ...formalPhotos,
    ...streetwearPhotos
].sort((a, b) => a.id - b.id); // Sort by ID to maintain original order