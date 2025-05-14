export interface WebAppManifest {
  name: string;
  short_name: string;
  description: string;
  start_url: string;
  display: "standalone" | "fullscreen" | "minimal-ui" | "browser";
  background_color: string;
  theme_color: string;
  orientation: "portrait-primary" | "landscape-primary" | "any";
  icons: Array<{
    src: string;
    sizes: string;
    type: string;
    purpose?: "any" | "maskable" | "monochrome";
  }>;
  shortcuts?: Array<{
    name: string;
    url: string;
    icons: Array<{
      src: string;
      sizes: string;
      type: string;
    }>;
  }>;
  screenshots?: Array<{
    src: string;
    sizes: string;
    type: string;
    label?: string;
  }>;
  related_applications?: Array<{
    platform: string;
    url: string;
    id?: string;
  }>;
  prefer_related_applications?: boolean;
  categories?: string[];
  lang?: string;
  dir?: "ltr" | "rtl" | "auto";
}