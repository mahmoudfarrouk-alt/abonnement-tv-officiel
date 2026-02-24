import blogImage1 from "@assets/generated_images/iptv_abonnement_streaming_service.png";
import blogImage2 from "@assets/generated_images/service_iptv_stable_fiable.png";
import blogImage3 from "@assets/generated_images/iptv_smarters_pro_app.png";
import blogImage4 from "@assets/generated_images/iptv_compatible_all_devices.png";
import blogImage5 from "@assets/generated_images/iptv_comparatif_meilleurs_abonnements.png";
import blogImage6 from "@assets/generated_images/france_iptv_chaînes_françaises.png";
import blogImage7 from "@assets/generated_images/iptv_guide_streaming_devices.png";

export const blogImages: Record<string, string> = {
  "1": blogImage1,
  "2": blogImage2,
  "3": blogImage3,
  "4": blogImage4,
  "5": blogImage5,
  "6": blogImage6,
  "7": blogImage7,
};

export function getBlogImage(id: string): string {
  return blogImages[id] || blogImage1;
}
