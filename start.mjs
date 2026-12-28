import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { randomBytes } from "node:crypto";
const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url)));
export function prerequisiteError(solo = false) {
  const siblings = [["store-one", "36-api/server.mjs"]];
  if (!solo) siblings.push(["user-1", "server.mjs"]);
  const missing = siblings.filter(([repo, file]) =>
    !existsSync(new URL("../" + repo + "/" + file, import.meta.url)),
  );
  if (!missing.length) return null;
  return [
    "Store Two needs these sibling checkouts beside its own folder:",
    ...missing.map(([repo]) => "  " + repo + ": https://github.com/GeorgePlattDemo/" + repo),
    "Clone the missing repositories and check out the exact revisions linked in README.md.",
    "For the yard desk without User-1, use node start.mjs --solo.",
  ].join("\n");
}
export async function start(
  dir,
  ports = [0, 0, 0],
  transport = fetch,
  solo = false,
) {
  const error = prerequisiteError(solo);
  if (error) throw Error(error);
  const { launch, release } = await import("../store-one/36-api/server.mjs");
  if (release !== "local-b616a94f0a73ab491d87d714")
    throw Error("Shared engine release mismatch " + release);
  const { desk } = await import("./desk.mjs");
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const two = read("yard.json"),
    stores = [],
    nodes = [];
  let home;
  async function close() {
    if (home?.listening) await new Promise((ok) => home.close(ok));
    await Promise.all(stores.splice(0).map((store) => store.close()));
  }
  async function add(cfg, nodeId, port, options) {
    const app = await launch(cfg, join(dir, nodeId + ".sqlite"), port, {
      nodeId,
      explain: true,
      ...options,
    });
    stores.push(app);
    nodes.unshift({
      nodeId,
      baseUrl: app.base,
      location: cfg.location,
      displayName: cfg.name,
      participationLevel: "FULL_CELL",
    });
  }
  try {
    await add(two, "store-two", ports[0], { desk });
    if (solo) return { stores, nodes, close };
    await add(
      {
        ...read("../store-one/21-interoperability/store.json"),
        name: "Store One · Independent yard",
      },
      "store-one",
      ports[1],
    );
    const { homeServer } = await import("../user-1/server.mjs");
    const key = join(dir, "owner.key");
    try {
      writeFileSync(key, randomBytes(32).toString("hex"), {
        flag: "wx",
        mode: 0o600,
      });
    } catch (e) {
      if (e.code !== "EEXIST") throw e;
    }
    const token = readFileSync(key, "utf8"),
      origin = "https://home.local";
    home = homeServer(
      origin,
      token,
      transport,
      null,
      join(dir, "owner.sqlite"),
      { nodes },
    );
    await new Promise((ok, fail) =>
      home.once("error", fail).listen(ports[2], "127.0.0.1", ok),
    );
    return {
      stores,
      nodes,
      token,
      origin,
      user: "http://127.0.0.1:" + home.address().port,
      close,
    };
  } catch (e) {
    await close();
    throw e;
  }
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const solo = process.argv.includes("--solo");
  const error = prerequisiteError(solo);
  if (error) {
    console.error(error);
    process.exit(1);
  }
  process.umask(0o077);
  const app = await start(
    process.env.STB_TWO_DIR || join(homedir(), ".stb-two"),
    [3202, 3201, 3200],
    fetch,
    solo,
  );
  console.log(
    "Store Two",
    app.stores[0].base,
    "\nPrivate manager key",
    app.stores[0].keys.manager,
  );
  if (app.user)
    console.log(
      "User-1",
      app.user + "/06-custody/intake.html",
      "\nStore One",
      app.stores[1].base + "/#" + app.stores[1].keys.manager,
    );
  for (const signal of ["SIGINT", "SIGTERM"])
    process.once(signal, async () => {
      await app.close();
      process.exit();
    });
}
