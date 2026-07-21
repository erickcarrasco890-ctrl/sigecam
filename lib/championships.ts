import { supabase } from "./supabase";

export async function getChampionships() {
  const { data, error } = await supabase
    .from("championships")
    .select("*")
    .order("season", { ascending: false });

  if (error) throw error;

  return data;
}