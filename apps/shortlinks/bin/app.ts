import { App } from "aws-cdk-lib";
import { CertificateStack } from "../lib/certificate-stack.ts";
import { ShortlinksStack } from "../lib/shortlinks-stack.ts";

const app = new App();
const account = process.env.CDK_DEFAULT_ACCOUNT;
const description = "go.sp3c1.com short links (apps/shortlinks in personal-website)";

// CloudFront only accepts certificates from us-east-1; everything else lives in eu-central-1.
const { certificate } = new CertificateStack(app, "ShortlinksCertificate", {
  env: { account, region: "us-east-1" },
  crossRegionReferences: true,
  description,
});

new ShortlinksStack(app, "Shortlinks", {
  env: { account, region: "eu-central-1" },
  crossRegionReferences: true,
  certificate,
  description,
});
