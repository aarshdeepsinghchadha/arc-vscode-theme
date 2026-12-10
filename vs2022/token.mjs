import { appendFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { getOIDCCredential } = require("@vscode/vsce/out/oidc.js");

const credential = await getOIDCCredential("arc-studio");
console.log(`::add-mask::${credential}`);
appendFileSync(process.env.GITHUB_ENV, `VS_MARKETPLACE_TOKEN=${credential}\n`);
