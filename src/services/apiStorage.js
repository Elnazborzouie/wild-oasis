import { Storage } from "appwrite";

const Bucket_ID = "6b09612f001e04721e89";
export function getCabinImages(fileId) {
  return Storage.getFileView({
    bucketId: Bucket_ID,
    fileId,
  });
}
