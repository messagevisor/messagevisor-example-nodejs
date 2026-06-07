const { createMessagevisor } = require("@messagevisor/sdk");
const { createICUModule } = require("@messagevisor/module-icu");

const DATAFILE_URL =
  "https://messagevisor-example-cloudflare-pages.pages.dev/production/messagevisor-web-en-US.json";

async function main() {
  const datafile = await fetch(DATAFILE_URL).then((res) => res.json());
  const m = createMessagevisor({
    datafile,
    modules: [createICUModule()],
  });

  console.log(m.translate("auth.signin"));
}

main();
