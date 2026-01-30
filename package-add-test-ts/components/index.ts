import * as pulumi from "@pulumi/pulumi";
export * from "./components";

export interface NotAPulumiIntercace {

}

export class NotAPulumiClass {

}

export interface MyCustomResourceArgs {
  foo: pulumi.Input<string>;
}

export interface MyCustomResourceState {
  foo: pulumi.Input<string>;
}

export function getVersion(): string {
  let version = require('./package.json').version;
  // Node allows for the version to be prefixed by a "v", while semver doesn't.
  // If there is a v, strip it off.
  if (version.indexOf('v') === 0) {
    version = version.slice(1);
  }
  return version;
}

export function resourceOptsDefaults(): any {
  return { version: getVersion() };
}

export class MyCustomResource extends pulumi.CustomResource {
  constructor(name: string, argsOrState?: MyCustomResourceArgs | MyCustomResourceState, opts?: pulumi.CustomResourceOptions) {
    let resourceInputs: pulumi.Inputs = {};
    opts = opts || {};
    if (opts.id) {
      const state = argsOrState as MyCustomResourceState | undefined;
      resourceInputs["foo"] = state?.foo;
    } else {
      const args = argsOrState as MyCustomResourceState | undefined;
      if (args?.foo === undefined && !opts.urn) {
        throw new Error("Missing required property 'foo'");
      }
      resourceInputs["foo"] = args?.foo;
      resourceInputs["result"] = undefined /*out*/;
    }
    opts = pulumi.mergeOptions(resourceOptsDefaults(), opts);
    super("myPackage:index:myCustomResource", name, resourceInputs, opts);
  }
}