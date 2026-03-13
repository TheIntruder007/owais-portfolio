import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import path from 'path';

cloudinary.config({ 
  cloud_name: 'dicp9otke', 
  api_key: '453558394159973', 
  api_secret: '2bOSyMv4JilBF3b3aCFg8AdbUAg',
});

const publicDir = './public';
const mappingFile = './video_urls.json';

const uploadLargePromise = (filePath) => {
    return new Promise((resolve, reject) => {
        cloudinary.uploader.upload_large(filePath, { resource_type: "video", chunk_size: 6000000 }, (error, result) => {
            if (error) return reject(error);
            resolve(result);
        });
    });
};

const uploadVideos = async () => {
    let mapping = {};
    if (fs.existsSync(mappingFile)) {
        try {
            mapping = JSON.parse(fs.readFileSync(mappingFile, 'utf8'));
        } catch (e) {}
    }

    try {
        const files = fs.readdirSync(publicDir).filter(f => f.endsWith('.mp4'));
        for (const file of files) {
            if (mapping[file]) {
                console.log(`Skipping ${file}, already uploaded: ${mapping[file]}`);
                continue;
            }

            const filePath = path.join(publicDir, file);
            console.log(`Uploading ${file} (using upload_large)...`);
            let retryCount = 0;
            let success = false;

            while (retryCount < 3 && !success) {
                try {
                    const result = await uploadLargePromise(filePath);
                    console.log(`Uploaded ${file}: ${result.secure_url}`);
                    mapping[file] = result.secure_url;
                    fs.writeFileSync(mappingFile, JSON.stringify(mapping, null, 2));
                    success = true;
                } catch(uploadErr) {
                    retryCount++;
                    console.error(`Upload failed for ${file} (attempt ${retryCount}/3):`, uploadErr.message || uploadErr);
                    if (retryCount >= 3) throw uploadErr;
                    await new Promise(res => setTimeout(res, 5000));
                }
            }
        }
        console.log('Done uploading all files!');
    } catch(err) {
        console.error('Error during upload script:', err.message || err);
    }
}

uploadVideos();
