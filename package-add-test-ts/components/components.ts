import * as pulumi from "@pulumi/pulumi";

export interface MyComponentArgs {
  someArg: pulumi.Input<string>;
}

export class MyComponent extends pulumi.ComponentResource {
  constructor(name: string, args: MyComponentArgs, opts: pulumi.ComponentResourceOptions) {
    super("myPackage:index:myComponent", name, opts);

    this.registerOutputs();
  }
}

export interface MyOtherComponentArgs {
  someArg: pulumi.Input<string>;
}

export class MyOtherComponent extends pulumi.ComponentResource {
  constructor(name: string, args: MyOtherComponentArgs, opts: pulumi.ComponentResourceOptions) {
    super("myPackage:index:myComponent", name, opts);

    this.registerOutputs();
  }
}