import { tablesDB } from "./appwrite";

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
