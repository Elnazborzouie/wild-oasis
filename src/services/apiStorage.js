import { Storage, Client, ID } from "appwrite";

const Bucket_ID = "6b09612f001e04721e89";
const client = new Client()
  .setEndpoint("https://fra.cloud.appwrite.io/v1") // Your API Endpoint
  .setProject("6b0716400017f06f593a"); // Your project ID
const storage = new Storage(client);

export function getCabinImages(fileId) {
  return storage.getFileView({
    bucketId: Bucket_ID,
    fileId,
  });
}

export async function uploadCabinImage(file) {
  const result = await storage.createFile({
    bucketId: Bucket_ID,
    fileId: ID.unique(),
    file,
  });
  return result.$id;
}
