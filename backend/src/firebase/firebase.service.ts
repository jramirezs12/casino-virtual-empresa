import { Injectable, OnModuleInit } from '@nestjs/common';
import admin from 'firebase-admin';
import type { Bucket } from '@google-cloud/storage';

@Injectable()
export class FirebaseService implements OnModuleInit {
  bucket!: Bucket;

  onModuleInit() {
    if (!admin.apps.length) {
      const bucketName = process.env.FIREBASE_STORAGE_BUCKET!;
      const hasADC = !!process.env.GOOGLE_APPLICATION_CREDENTIALS;

      if (hasADC) {
        // Cargará las credenciales del JSON apuntado por GOOGLE_APPLICATION_CREDENTIALS
        admin.initializeApp({
          credential: admin.credential.applicationDefault(),
          storageBucket: bucketName,
        });
      } else if (
        process.env.FIREBASE_PROJECT_ID &&
        process.env.FIREBASE_CLIENT_EMAIL &&
        process.env.FIREBASE_PRIVATE_KEY
      ) {
        // Soporte para credenciales via variables de entorno
        const privateKey = process.env.FIREBASE_PRIVATE_KEY!.replace(/\\n/g, '\n');
        admin.initializeApp({
          credential: admin.credential.cert({
            projectId: process.env.FIREBASE_PROJECT_ID!,
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL!,
            privateKey,
          }),
          storageBucket: bucketName,
        });
      } else if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
        // Alternativa: JSON completo en una sola variable de entorno
        const creds = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
        if (typeof creds.private_key === 'string') {
          creds.private_key = creds.private_key.replace(/\\n/g, '\n');
        }
        admin.initializeApp({
          credential: admin.credential.cert(creds),
          storageBucket: bucketName,
        });
      } else {
        throw new Error(
          'Firebase credentials not configured. Set GOOGLE_APPLICATION_CREDENTIALS or FIREBASE_* env vars.',
        );
      }
    }
    this.bucket = admin.storage().bucket();
  }

  async uploadBuffer(path: string, buffer: Buffer, contentType: string, makePublic = true) {
    const file = this.bucket.file(path);
    await file.save(buffer, { contentType, public: makePublic, resumable: false, validation: false });
    if (makePublic) await file.makePublic();
    return `https://storage.googleapis.com/${this.bucket.name}/${path}`;
  }
}