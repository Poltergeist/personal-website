import { App } from "aws-cdk-lib";
import { ShortlinksStack } from "../lib/shortlinks-stack.ts";

const app = new App();

// us-east-1: CloudFront only accepts certificates from there.
new ShortlinksStack(app, "Shortlinks", {
  env: { region: "us-east-1" },
  description: "go.sp3c1.com short links (apps/shortlinks in personal-website)",
});
