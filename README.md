# TOML Language Support

VS Code extension providing syntax highlighting and smart completions for [TOML](https://toml.io) files.

## Features

### Syntax Highlighting

Full grammar coverage for the TOML spec:

- Keys — bare, quoted, and dotted
- Strings — basic (`"`), literal (`'`), and multiline (`"""` / `'''`) with escape highlighting
- Numbers — decimal, hex (`0x`), octal (`0o`), binary (`0b`), floats, `inf`, `nan`
- Dates and times — offset datetime, local datetime, local date, local time
- Booleans, arrays, inline tables
- Table headers `[table]` and array-of-tables `[[table]]`
- Comments

### Completions

**`Cargo.toml`** — section headers and per-section key snippets:

| Section | Example keys |
|---|---|
| `[package]` | `name`, `version`, `edition`, `license`, `rust-version`, … |
| `[profile.release]` | `opt-level`, `lto`, `codegen-units`, `panic`, `strip`, … |
| `[workspace]` | `members`, `exclude`, `resolver` |

**`pyproject.toml`** — section headers and per-section key snippets:

| Section | Example keys |
|---|---|
| `[project]` | `name`, `version`, `requires-python`, `dependencies`, … |
| `[build-system]` | `requires`, `build-backend` |
| `[tool.black]` | `line-length`, `target-version`, `skip-string-normalization` |
| `[tool.ruff]` / `[tool.ruff.lint]` | `select`, `ignore`, `fixable`, … |
| `[tool.mypy]` | `strict`, `python_version`, `ignore_missing_imports`, … |
| `[tool.pytest.ini_options]` | `testpaths`, `addopts`, `markers`, … |

**Any `.toml` file** — value snippets triggered after `=`:
`true`, `false`, datetime, date, array `[]`, inline table `{}`

## Installation

### From VSIX

```bash
npm run package
code --install-extension toml-language-support-0.1.0.vsix
```

### Symlink (for local development)

```bash
ln -s /path/to/toml-vsc-extension ~/.vscode/extensions/toml-language-support
```

Reload VS Code after symlinking (**Developer: Reload Window**).

## Development

**Requirements:** Node.js, npm

```bash
git clone https://github.com/tekgrrl/toml-vsc-extension
cd toml-vsc-extension
npm install
```

Open the folder in VS Code and press **F5** to launch an Extension Development Host with the extension pre-loaded. The build task runs automatically before launch.

To watch for changes during development:

```bash
npm run watch
```

## License

[MIT](LICENSE)
