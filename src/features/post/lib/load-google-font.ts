import { cacheLife } from "next/cache";

const TRUETYPE_URL = /src: url\((.+?)\) format\('truetype'\)/;

async function fetchOk(url: string) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Google Fonts returned ${response.status} for ${url}`);
  }
  return response;
}

export async function loadGoogleFont(family: string, weight: number) {
  "use cache";
  cacheLife("max");

  const query = new URLSearchParams({ family: `${family}:wght@${weight}` });
  const stylesheet = await fetchOk(
    `https://fonts.googleapis.com/css2?${query}`,
  );
  const fontUrl = (await stylesheet.text()).match(TRUETYPE_URL)?.[1];
  if (!fontUrl) {
    throw new Error(`Google Fonts has no TrueType file for ${family}`);
  }

  const font = await fetchOk(fontUrl);
  return font.arrayBuffer();
}
