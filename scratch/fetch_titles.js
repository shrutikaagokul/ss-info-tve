const fs = require("fs");
const path = require("path");

const dataPath = path.join(__dirname, "../src/lib/data.ts");
let fileContent = fs.readFileSync(dataPath, "utf8");

// Helper to extract YouTube video ID
function getYouTubeId(url) {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
}

// Regex to find video objects in TypeScript code:
// {
//   id: "...",
//   title: "...",
//   org: "...",
//   industry: "...",
//   network: "...",
//   year: "...",
//   thumbnail: "...",
//   youtubeUrl: "...",
//   duration: "..."
// }
const videoRegex = /\{[^}]*id:\s*"([^"]+)"[^}]*title:\s*"([^"]+)"[^}]*youtubeUrl:\s*"([^"]+)"[^}]*\}/g;

async function run() {
  const matches = [...fileContent.matchAll(videoRegex)];
  console.log(`Found ${matches.length} video objects to update.`);

  for (const match of matches) {
    const fullMatchText = match[0];
    const id = match[1];
    const oldTitle = match[2];
    const youtubeUrl = match[3];

    const videoId = getYouTubeId(youtubeUrl);
    if (!videoId) continue;

    console.log(`Fetching title for ${id} (URL: ${youtubeUrl})...`);
    try {
      const response = await fetch(
        `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`
      );
      if (response.ok) {
        const data = await response.json();
        if (data.title) {
          const newTitle = data.title.replace(/"/g, '\\"');
          console.log(`  Success: "${oldTitle}" -> "${newTitle}"`);

          // Replace the exact title line inside this specific video match text:
          const titleRegex = /(title:\s*")([^"]+)(")/;
          const updatedMatchText = fullMatchText.replace(titleRegex, `$1${newTitle}$3`);

          fileContent = fileContent.replace(fullMatchText, updatedMatchText);
        }
      } else {
        console.error(`  Failed to fetch for ${id}: HTTP status ${response.status}`);
      }
    } catch (err) {
      console.error(`  Error fetching for ${id}:`, err);
    }
    // Sleep briefly to be nice to the API
    await new Promise(r => setTimeout(r, 100));
  }

  fs.writeFileSync(dataPath, fileContent, "utf8");
  console.log("data.ts has been updated successfully.");
}

run();
