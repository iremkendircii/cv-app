import AWS from 'aws-sdk';
import crypto from 'crypto';
import { AppError } from '../utils/errors';

export class VideoService {
  private s3: AWS.S3;
  private bucketName: string;

  constructor() {
    this.s3 = new AWS.S3({
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      region: process.env.AWS_REGION || 'us-east-1',
    });
    this.bucketName = process.env.S3_VIDEO_BUCKET || 'recruitment-videos';
  }

  async initializeUpload(
    userId: string,
    fileName: string,
    fileSize: number,
    mimeType: string
  ) {
    const videoId = crypto.randomUUID();
    const s3Key = this.generateS3Key(userId, videoId, 'compressed.mp4');

    const multipartUpload = await this.s3.createMultipartUpload({
      Bucket: this.bucketName,
      Key: s3Key,
      ContentType: mimeType,
      ServerSideEncryption: 'AES256',
      Metadata: {
        userId,
        videoId,
        originalFileName: fileName,
      },
    }).promise();

    return {
      uploadId: multipartUpload.UploadId!,
      videoId,
      s3Key,
    };
  }

  async uploadChunk(
    uploadId: string,
    s3Key: string,
    chunkIndex: number,
    chunk: Buffer
  ) {
    const partNumber = chunkIndex + 1;

    const uploadPart = await this.s3.uploadPart({
      Bucket: this.bucketName,
      Key: s3Key,
      PartNumber: partNumber,
      UploadId: uploadId,
      Body: chunk,
    }).promise();

    return uploadPart.ETag!;
  }

  async completeUpload(
    uploadId: string,
    s3Key: string,
    parts: Array<{ PartNumber: number; ETag: string }>
  ) {
    await this.s3.completeMultipartUpload({
      Bucket: this.bucketName,
      Key: s3Key,
      UploadId: uploadId,
      MultipartUpload: {
        Parts: parts,
      },
    }).promise();

    const url = this.generateSignedUrl(s3Key, 3600);
    return url;
  }

  generateS3Key(userId: string, videoId: string, fileName: string): string {
    const hash = crypto
      .createHash('sha256')
      .update(`${userId}-${videoId}`)
      .digest('hex')
      .substring(0, 8);

    return `videos/${userId}/${hash}/${videoId}/${fileName}`;
  }

  generateSignedUrl(s3Key: string, expiresIn: number): string {
    return this.s3.getSignedUrl('getObject', {
      Bucket: this.bucketName,
      Key: s3Key,
      Expires: expiresIn,
    });
  }
}

