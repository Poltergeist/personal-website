import { CfnOutput, Stack, type StackProps } from "aws-cdk-lib";
import type * as acm from "aws-cdk-lib/aws-certificatemanager";
import * as cloudfront from "aws-cdk-lib/aws-cloudfront";
import * as origins from "aws-cdk-lib/aws-cloudfront-origins";
import { fallback, host, shortLinks } from "@site/links";
import type { Construct } from "constructs";
import { functionCode } from "./function-code.ts";

/**
 * go.sp3c1.com: a CloudFront distribution whose viewer-request function answers every
 * request with a redirect, so the origin is never contacted.
 * The certificate comes from CertificateStack in us-east-1. DNS for sp3c1.com is not in
 * Route 53: the go CNAME is added by hand (see README).
 */
export interface ShortlinksStackProps extends StackProps {
  certificate: acm.ICertificate;
}

export class ShortlinksStack extends Stack {
  constructor(scope: Construct, id: string, props: ShortlinksStackProps) {
    super(scope, id, props);
    const { certificate } = props;

    const redirect = new cloudfront.Function(this, "Redirect", {
      runtime: cloudfront.FunctionRuntime.JS_2_0,
      comment: `Short links for ${host}`,
      code: cloudfront.FunctionCode.fromInline(functionCode(shortLinks(), fallback)),
    });

    const distribution = new cloudfront.Distribution(this, "Distribution", {
      comment: host,
      domainNames: [host],
      certificate,
      priceClass: cloudfront.PriceClass.PRICE_CLASS_100,
      httpVersion: cloudfront.HttpVersion.HTTP2_AND_3,
      defaultBehavior: {
        // Required by CloudFront but never reached: the function answers first.
        origin: new origins.HttpOrigin(new URL(fallback).host),
        viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
        cachePolicy: cloudfront.CachePolicy.CACHING_DISABLED,
        functionAssociations: [{ function: redirect, eventType: cloudfront.FunctionEventType.VIEWER_REQUEST }],
      },
    });

    new CfnOutput(this, "CnameTarget", {
      description: `Point ${host} (CNAME) here`,
      value: distribution.distributionDomainName,
    });
  }
}
