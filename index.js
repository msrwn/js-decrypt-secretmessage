async function decodeSecretMessage(docUrl) {
  // Fetch the published Google Doc HTML
  const response = await fetch(docUrl);
  if (!response.ok) {
    throw new Error("Failed to fetch Google Doc");
  }

  const html = await response.text();

  // Parse HTML into DOM
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");

  // Get table rows (skip header row)
  const rows = Array.from(doc.querySelectorAll("table tr")).slice(1);

  const entries = [];
  let maxX = 0;
  let maxY = 0;

  // Extract data from table
  for (const row of rows) {
    const cells = row.querySelectorAll("td");
    if (cells.length !== 3) continue;

    const x = parseInt(cells[0].innerText.trim(), 10);
    const char = cells[1].innerText;
    const y = parseInt(cells[2].innerText.trim(), 10);

    entries.push({ x, y, char });
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y);
  }

  // Create grid filled with spaces
  const grid = Array.from({ length: maxY + 1 }, () =>
    Array.from({ length: maxX + 1 }, () => " ")
  );

  // Place characters (grid[y][x])
  for (const { x, y, char } of entries) {
    grid[y][x] = char;
  }

  // IMPORTANT: print grid with Y-axis inverted
  // (highest y first, lowest y last)
  for (let y = grid.length - 1; y >= 0; y--) {
    console.log(grid[y].join(""));
  }
}

decodeSecretMessage("https://docs.google.com/document/d/e/2PACX-1vRPzbNQcx5UriHSbZ-9vmsTow_R6RRe7eyAU60xIF9Dlz-vaHiHNO2TKgDi7jy4ZpTpNqM7EvEcfr_p/pub");
