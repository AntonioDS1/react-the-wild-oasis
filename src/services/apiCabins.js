import supabase, { supabaseUrl } from "./supabase";

export const getCabins = async ({ filter, sortBy }) => {
  let query = supabase.from("Cabins").select("*");

  if (filter) query = query[filter.method || "eq"](filter.field, filter.value);
  if (sortBy)
    query = query.order(sortBy.field, {
      ascending: sortBy.direction === "asc",
    });

  const { data, error } = await query;

  if (error) {
    console.error(error.message);
    throw new Error(error.message);
  }
  return data;
  /*FROM Table Editor => ... => View API Docs */
};

export const deleteCabin = async (id) => {
  const { data, error } = await supabase.from("Cabins").delete().eq("id", id);
  if (error) {
    console.error(error.message);
    throw new Error(error.message);
  }
  return data;
};
export const createEditCabin = async (newCabin, id) => {
  const hasImagePath = newCabin.image?.startsWith?.(supabaseUrl);
  // CREATE CABIN

  // URL: https://ophzjgxpuplhrtuhutjb.supabase.co/storage/v1/object/public/Cabin_Imgs/cabin-001.jpg
  const imgName = `${Math.random()}-${newCabin.image.name}`.replaceAll("/", "");
  const imgPath = hasImagePath
    ? newCabin.image
    : `${supabaseUrl}/storage/v1/object/public/Cabin_Imgs/${imgName}`;

  let query = supabase.from("Cabins");

  // A) CREATE

  if (!id) {
    query = query.insert([{ ...newCabin, image: imgPath }]);
  }

  // B) EDIT

  if (id) {
    query = query.update({ ...newCabin, image: imgPath }).eq("id", id);
  }

  const { data, error } = await query.select().single();

  if (error) {
    console.error(error.message);
    throw new Error(error.message);
  }

  // UPLOAD IMAGE

  if (!hasImagePath) {
    const { error: storageError } = await supabase.storage
      .from("Cabin_Imgs")
      .upload(imgName, newCabin.image);

    if (storageError) {
      await supabase.from("Cabins").delete().eq("id", data.id);
      throw new Error(storageError.message);
    }
  }
  return data;
};
