// const {
//   S3Client,
//   PutObjectCommand,
//   GetObjectCommand,
//   DeleteObjectsCommand,
// } = require('@aws-sdk/client-s3');
// const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');

// class AwsService {
//   constructor() {
//     const region = process.env.AWS_REGION;
//     const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
//     const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;

//     if (!region || !accessKeyId || !secretAccessKey) {
//       throw new Error(
//         'AWS configuration is missing. Please check AWS_REGION, AWS_ACCESS_KEY_ID, and AWS_SECRET_ACCESS_KEY in your environment variables.'
//       );
//     }

//     this.s3Client = new S3Client({
//       region,
//       credentials: {
//         accessKeyId,
//         secretAccessKey,
//       },
//     });

//     this.bucket = process.env.AWS_S3_BUCKET;
//     if (!this.bucket) {
//       throw new Error(
//         'AWS_S3_BUCKET is not defined in environment variables.'
//       );
//     }
//   }

//   /**
//    * Upload file to S3
//    * @param {Express.Multer.File} file 
//    * @param {string} userId 
//    * @param {string} folder 
//    * @returns {Promise<{key: string, url: string}>}
//    */
//   async uploadFile(file, userId, folder) {
//     const key = ${folder}/${userId}/${Date.now()}-${file.originalname};
    
//     const params = {
//       Bucket: this.bucket,
//       Key: key,
//       Body: file.buffer,
//       ContentType: file.mimetype,
//     };

//     try {
//       await this.s3Client.send(new PutObjectCommand(params));
//       const signedUrl = await this.getSignedUrl(key);
//       return { key, url: signedUrl };
//     } catch (error) {
//       throw new Error(Failed to upload file to S3: ${error.message});
//     }
//   }

//   /**
//    * Update file in S3 (overwrite existing file)
//    * @param {Express.Multer.File} file 
//    * @param {string} key 
//    * @returns {Promise<{key: string, url: string}>}
//    */
//   async updateFile(file, key) {
//     const params = {
//       Bucket: this.bucket,
//       Key: key,
//       Body: file.buffer,
//       ContentType: file.mimetype,
//     };

//     try {
//       await this.s3Client.send(new PutObjectCommand(params));
//       const signedUrl = await this.getSignedUrl(key);
//       return { key, url: signedUrl };
//     } catch (error) {
//       throw new Error(Failed to update file in S3: ${error.message});
//     }
//   }

//   /**
//    * Delete multiple files from S3
//    * @param {string[]} keys 
//    * @returns {Promise<void>}
//    */
//   async deleteFiles(keys) {
//     const deleteParams = {
//       Bucket: this.bucket,
//       Delete: {
//         Objects: keys.map((key) => ({ Key: key })),
//         Quiet: false,
//       },
//     };

//     try {
//       await this.s3Client.send(new DeleteObjectsCommand(deleteParams));
//     } catch (error) {
//       throw new Error(Failed to delete files from S3: ${error.message});
//     }
//   }

//   /**
//    * Delete single file from S3
//    * @param {string} key 
//    * @returns {Promise<void>}
//    */
//   async deleteFile(key) {
//     return this.deleteFiles([key]);
//   }

//   /**
//    * Generate signed URL for private S3 object
//    * @param {string} key 
//    * @param {number} expiresIn - Expiration time in seconds (default: 7 days)
//    * @returns {Promise<string>}
//    */
//   async getSignedUrl(key, expiresIn = 604800) {
//     const command = new GetObjectCommand({
//       Bucket: this.bucket,
//       Key: key,
//     });

//     try {
//       const signedUrl = await getSignedUrl(this.s3Client, command, {
//         expiresIn,
//       });
//       return signedUrl;
//     } catch (error) {
//       throw new Error(Failed to generate signed URL: ${error.message});
//     }
//   }

//   /**
//    * Get multiple signed URLs
//    * @param {string[]} keys 
//    * @param {number} expiresIn 
//    * @returns {Promise<Array<{key: string, url: string}>>}
//    */
//   async getMultipleSignedUrls(keys, expiresIn = 604800) {
//     try {
//       const urlPromises = keys.map(async (key) => {
//         const url = await this.getSignedUrl(key, expiresIn);
//         return { key, url };
//       });

//       return await Promise.all(urlPromises);
//     } catch (error) {
//       throw new Error(Failed to generate multiple signed URLs: ${error.message});
//     }
//   }

//   /**
//    * Check if file exists in S3
//    * @param {string} key 
//    * @returns {Promise<boolean>}
//    */
//   async fileExists(key) {
//     try {
//       await this.s3Client.send(new GetObjectCommand({
//         Bucket: this.bucket,
//         Key: key,
//       }));
//       return true;
//     } catch (error) {
//       if (error.name === 'NoSuchKey') {
//         return false;
//       }
//       throw error;
//     }
//   }
// }

// // Create and export singleton instance
// module.exports = new AwsService();