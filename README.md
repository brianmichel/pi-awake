# pi-awake

`pi-awake` is a pi extension that keeps your machine awake while pi is actively working.

On macOS it runs `caffeinate` during active agent work and stops it again when pi goes idle.

## Features

- starts automatically when pi begins working
- stops automatically when work finishes
- shows a compact footer status while active
- uses a built-in default configuration
- structured so Linux and Windows support can be added later

## Requirements

- macOS for the current implementation
- [pi](https://pi.dev/)
- Node.js via `mise` or your local toolchain

## Repo layout

- `extensions/pi-awake/index.ts` — extension entrypoint
- `extensions/pi-awake/platform.ts` — platform-specific power inhibition
- `extensions/pi-awake/status.ts` — pi status rendering
- `extensions/pi-awake/types.ts` — shared types
- `package.json` — pi package manifest
- `mise.toml` — local tooling tasks

## Install dependencies

### With mise

```bash
mise install
mise run install
```

### With npm

```bash
npm install
```

## Validate

```bash
mise run check
```

or:

```bash
npm run check
```

## Test

```bash
mise run test
```

or:

```bash
npm test
```

## Run in pi

### Load directly from this repo

```bash
pi -e .
```

### Install into pi

```bash
pi install .
```

If pi is already running, use `/reload`.

## Testing

1. Start pi with the extension loaded.
2. Give pi a task that takes a little time.
3. Confirm the footer status appears while pi is active.
4. Confirm the status disappears when pi becomes idle.
5. Optionally verify `caffeinate` is running from another terminal:

```bash
pgrep -fl caffeinate
```

## Notes

Pi loads TypeScript extensions directly, so there is no separate transpile step right now. `build` currently just runs the typecheck.
