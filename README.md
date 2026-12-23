<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/plugmind-logo-dark.png">
    <img src="docs/assets/plugmind-logo-light.png" alt="PlugMind" width="420">
  </picture>
</p>

# PlugMind

English | [中文](README.zh.md)

PlugMind is an open-source AI agent harness with a desktop app, a Web UI and a command-line interface.

It is built on an **everything-is-a-plugin** architecture and powered by [Cordis](https://github.com/cordiverse/cordis), whose design is described in [_A Programming Paradigm for Spatiotemporal Composability_](https://arxiv.org/abs/2608.25512).

## Developer preview

PlugMind is in _developer preview_ and iterating rapidly. **THERE WILL BE COMPATIBILITY-BREAKING CHANGES.**

Review the [safety notice](SAFETY.md) before running the project.

## Run

### Run from source

To run from a repository checkout, install `Node.js` and `pnpm`, then run:

```sh
git clone <your-plugmind-repository-url> PlugMind
cd PlugMind
pnpm install
pnpm run build
pnpm dsh web
```

`pnpm run build` prepares the repository artifacts. `pnpm dsh web` uses those built artifacts without rebuilding.

The Web UI starts at `http://127.0.0.1:3080` by default and opens in the default browser for a local launch. An SSH launch only prints the host URL because the SSH client or editor owns the local forwarded address. Pass `--no-open` to run the server without opening a browser. See [Web UI guide](docs/user/guide/index.md).

The command-line entry point is still named `dsh`.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Development

Start with the [development guide](docs/development.md) and [architecture documentation](docs/architecture.md).

`pnpm run dev:web` builds, serves, and rebuilds client bundles on source edits in one terminal, and `make help` lists the matching Make targets for Web and Desktop; the guide's application commands section owns the full table.

For agents, follow [AGENTS.md](AGENTS.md).

## License

[MIT](LICENSE)

Third-party dependencies and their licenses are disclosed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
