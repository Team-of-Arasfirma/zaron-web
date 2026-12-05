// Set polling before Next loads Watchpack for route discovery and Webpack.
process.env.WATCHPACK_POLLING = "1000";
process.argv.splice(2, 0, "dev", "--webpack");
require("next/dist/bin/next");
