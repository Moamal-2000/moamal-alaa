"use server";

import { CONTRIBUTIONS_CACHE_TAG } from "@/constants/contributions";
import { refresh, updateTag } from "next/cache";

export async function retryContributions() {
  updateTag(CONTRIBUTIONS_CACHE_TAG);
  refresh();
}
