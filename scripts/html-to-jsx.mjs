import fs from "fs";
import path from "path";

const html = fs.readFileSync(
  path.join(process.cwd(), "legacy/index.html"),
  "utf8"
);

const bodyStart = html.indexOf("<body>");
const scriptStart = html.indexOf("<script>", bodyStart);
if (bodyStart === -1 || scriptStart === -1) throw new Error("Body or script not found");

let chunk = html.slice(bodyStart + "<body>".length, scriptStart).trim();

chunk = chunk
  .replace(/\bclass=/g, "className=")
  .replace(/style="margin-top:0"/g, "style={{ marginTop: 0 }}")
  .replace(/style="align-self:flex-start"/g, 'style={{ alignSelf: "flex-start" }}')
  .replace(/style="position:absolute"/g, 'style={{ position: "absolute" }}')
  .replace(/src="logo\.png"/g, 'src="/logo.png" width={180} height={64}')
  .replace(/<img\b([^>]*?)>/gi, "<img$1 />");

const out = `export function LandingMarkup() {
  return (
    <>
${chunk
  .split("\n")
  .map((line) => (line.trim() ? "      " + line : ""))
  .join("\n")}
    </>
  );
}
`;

fs.mkdirSync(path.join(process.cwd(), "components/landing"), { recursive: true });
fs.writeFileSync(
  path.join(process.cwd(), "components/landing/LandingMarkup.tsx"),
  out
);

console.log("Wrote components/landing/LandingMarkup.tsx");