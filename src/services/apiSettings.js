import { tablesDB } from "./appwrite";
const TABLE_ID = "6b071df00026fa56d530";
const DATABASE_ID = "6b071ac10013292f4ad1";
export async function getSettings() {
  try {
    const response = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: TABLE_ID,
    });
    return response.rows[0];
  } catch (error) {
    console.error("Error loading cabins:", error);
    throw new Error("Cabins could not be louded");
  }
}
export async function updateSettings(newSetting) {
  const updateSetting = await tablesDB.updateRow({
    databaseId: DATABASE_ID,
    tableId: TABLE_ID,
    rowId: "6b1040fe001dfcd0e00e",

    data: newSetting,
  });
  return updateSetting;
}
