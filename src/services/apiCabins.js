import { ID } from "appwrite";
import { tablesDB } from "./appwrite";
import { uploadCabinImage } from "./apiStorage";

const DATABASE_ID = "6b071ac10013292f4ad1";
const TABLE_ID = "6b071ad30002033a6d5c";
export async function getCabins() {
  try {
    const response = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: TABLE_ID,
    });
    return response.rows;
  } catch (error) {
    console.error("Error loading cabins:", error);
    throw new Error("Cabins could not be louded");
  }
}
export async function deleteCabin(id) {
  return await tablesDB.deleteRow({
    databaseId: DATABASE_ID,
    tableId: TABLE_ID,
    rowId: id,
  });
}

export async function addCabin(newCabin) {
  console.log(newCabin);
  const res = await tablesDB.createRow({
    databaseId: DATABASE_ID,
    tableId: TABLE_ID,
    rowId: ID.unique(),
    data: newCabin,
  });
  console.log(res);
}
export async function updateCabin({ newCabin, id, oldImageId }) {
  let imageId = oldImageId;
  let newImageId;
  if (newCabin.image?.length > 0) {
    newImageId = await uploadCabinImage(newCabin.image[0]);
    imageId = newImageId;
  }
  //const { image, ...cabinData } = newCabin;
  const updateCabin = await tablesDB.updateRow({
    databaseId: DATABASE_ID,
    tableId: TABLE_ID,
    rowId: id,
    data: {
      ...newCabin,
      image: imageId,
    },
  });
  return updateCabin;
}
