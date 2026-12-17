import { prerenderToNodeStream } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import { AppContent } from "./App.jsx";

export async function render(url) {
  const { prelude } = await prerenderToNodeStream(
    <StaticRouter location={url}>
      <AppContent />
    </StaticRouter>,
  );

  const chunks = [];
  return new Promise((resolve, reject) => {
    prelude.on("data", (chunk) => chunks.push(chunk));
    prelude.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    prelude.on("error", reject);
  });
}
