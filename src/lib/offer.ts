import { cacheLife } from "next/cache";
import { isOfferOpen } from "@/config/offer";

/** Whether pages are built with the offer on them. Checked again every hour, so it also leaves the HTML once it is over. */
export async function getOfferOpen() {
  "use cache";
  cacheLife("hours");
  return isOfferOpen(Date.now());
}
