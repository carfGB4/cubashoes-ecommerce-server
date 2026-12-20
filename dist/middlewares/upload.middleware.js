import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import multer from 'multer';
import { env } from '../config/env.js';
import { ACCEPTED_IMAGE_TYPES, MAX_IMAGE_SIZE_BYTES } from '../constants/index.js';
fs.mkdirSync(env.uploadsDir, { recursive: true });
const storage = multer.diskStorage({
    destination: (_req, _file, callback) => {
        callback(null, env.uploadsDir);
    },
    filename: (_req, file, callback) => {
        const extension = path.extname(file.originalname).toLowerCase();
        callback(null, `${randomUUID()}${extension}`);
    },
});
const upload = multer({
    storage,
    limits: { fileSize: MAX_IMAGE_SIZE_BYTES, files: 1 },
    fileFilter: (_req, file, callback) => {
        if (!ACCEPTED_IMAGE_TYPES.includes(file.mimetype)) {
            callback(new Error('Formato no permitido. Sube una imagen JPG, PNG, WEBP o AVIF.'));
            return;
        }
        callback(null, true);
    },
});
/** Acepta una única imagen en el campo `image` del formulario multipart. */
export const uploadProductImage = upload.single('image');
//# sourceMappingURL=upload.middleware.js.map