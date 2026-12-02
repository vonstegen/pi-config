import core from "/home/andre/Developer/pi-infra/packages/core/index.ts";
import wikiJanitor from "/home/andre/Developer/pi-infra/packages/wiki-janitor/index.ts";
import backup from "/home/andre/Developer/pi-infra/packages/backup/index.ts";
import { loadPersonas } from "/home/andre/Developer/pi-infra/packages/personas/index.ts";
import { loadIntegrations } from "/home/andre/Developer/pi-infra/packages/integrations/index.ts";
import { provision } from "/home/andre/Developer/pi-infra/packages/provisioner/index.ts";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default async function (pi: ExtensionAPI) {
  console.log("[pi-infra] Starting federated bootstrap...");

  await provision(pi);

  console.log("[pi-infra] Bootstrap loaded -- initializing full system.");
  core(pi);
  wikiJanitor(pi);
  backup(pi);
  loadIntegrations(pi);
  loadPersonas(pi);
}
