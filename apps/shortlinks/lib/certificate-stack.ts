import { Stack, type StackProps } from "aws-cdk-lib";
import * as acm from "aws-cdk-lib/aws-certificatemanager";
import { host } from "@site/links";
import type { Construct } from "constructs";

/**
 * The certificate for go.sp3c1.com. Its own stack because CloudFront only accepts
 * certificates from us-east-1, while everything else lives in eu-central-1.
 * DNS for sp3c1.com is not in Route 53: the validation record is added by hand (see README).
 */
export class CertificateStack extends Stack {
  readonly certificate: acm.ICertificate;

  constructor(scope: Construct, id: string, props: StackProps) {
    super(scope, id, props);

    this.certificate = new acm.Certificate(this, "Certificate", {
      domainName: host,
      validation: acm.CertificateValidation.fromDns(),
    });
  }
}
