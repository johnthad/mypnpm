# A pnpm monorepo Demo with @open-wc Tools

This code demostrates an approach to developing apps and web components within a [pnpm](https://pnpm.io/)
monorepo. It is my hope that this demo will help other users of [open-wc](https://github.com/open-wc/open-wc)
to get started with pnpm, and that it will serve as a starting place for refining an approach.

This code also demostrates an issue with `@web/test-runner` and pnpm that I hope can be resolved.

The app and webcomponent follow the [open-wc](https://github.com/open-wc/open-wc) recommendation.

## Installation

```bash
pnpm install
```

If you experience timeout errors with the install, run it with concurrency disabled.

```bash
pnpm -r --network-concurrency=1 install
```

## Running

To demo the app, run

```bash
pnpm --filter "./apps/my-app" run start
```

To demo the component, run

```bash
pnpm --filter "./components/my-component" run start
```

## Testing with Web Test Runner

To execute a single test run of the component, run

```bash
pnpm --filter "./components/my-component" run test
```

This command creates _a lot_ of error messages in the console, but does run the web
components' tests and creates the coverage report. The converage report is not as clean
as it is when run with npm. There are many attempts to check files from `node_modules`
but the code is covered. I have pointed out these console errors and report issues on the
**Modern Web** Discord channel.

## How this code was created

This code began with a basic directory structure:

```
pnpm/
  apps/
  components/
  pnpm-workspace.yaml
```

The component was created by running `npm init @open-wc` inside `components` to create the `my-component`
web components, and `npm init @open-wc` inside `apps` to create `my-app`.

I used `apps/my-app/package.json` as the starting point for the top level `package.json`. I removed
`devDependencies` from the `package.json` files in `apps` and `components`. I added `"my-component": "workspace:*"`
as a `dependency` for `apps/my-app` and modified `apps/my-app/src/MyApp.js` to use it. I moved the
`web-dev-server.config.js` and `web-test-runner.config.js` files to the top levels of `apps` and `components`
to reduce duplication when more `apps` and `components` are created. There are likely other duplications to
remove as well.

At last I ran `pnpm install` and modified `pnpm-workspace.yaml` as necessary to resolve build conflicts.
From my limited experience, `pnpm` is much more finicky than npm about peer dependencies. The command
`pnpm peers check` can help you sort out these conflicts.
