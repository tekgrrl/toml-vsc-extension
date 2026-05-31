import * as path from 'path';
import * as vscode from 'vscode';

type SchemaKey = {
  label: string;
  detail?: string;
  insertText?: string;
  kind?: vscode.CompletionItemKind;
};

type Schema = {
  sections: SchemaKey[];
  keys: Record<string, SchemaKey[]>;
};

const CARGO_SCHEMA: Schema = {
  sections: [
    { label: '[package]', detail: 'Package metadata' },
    { label: '[dependencies]', detail: 'Runtime dependencies' },
    { label: '[dev-dependencies]', detail: 'Development dependencies' },
    { label: '[build-dependencies]', detail: 'Build script dependencies' },
    { label: '[features]', detail: 'Optional feature flags' },
    { label: '[lib]', detail: 'Library target config' },
    { label: '[[bin]]', detail: 'Binary target config' },
    { label: '[[example]]', detail: 'Example target config' },
    { label: '[[test]]', detail: 'Integration test target' },
    { label: '[[bench]]', detail: 'Benchmark target config' },
    { label: '[workspace]', detail: 'Workspace configuration' },
    { label: '[profile.release]', detail: 'Release build profile' },
    { label: '[profile.dev]', detail: 'Debug build profile' },
    { label: '[badges]', detail: 'README badge metadata' },
  ],
  keys: {
    package: [
      { label: 'name', insertText: 'name = "$1"', detail: 'Package name' },
      { label: 'version', insertText: 'version = "0.1.0"', detail: 'Package version (semver)' },
      { label: 'edition', insertText: 'edition = "2021"', detail: 'Rust edition' },
      { label: 'description', insertText: 'description = "$1"', detail: 'Short description' },
      { label: 'authors', insertText: 'authors = ["$1"]', detail: 'Author list' },
      { label: 'license', insertText: 'license = "$1"', detail: 'SPDX license identifier' },
      { label: 'repository', insertText: 'repository = "$1"', detail: 'Source repository URL' },
      { label: 'homepage', insertText: 'homepage = "$1"', detail: 'Project homepage URL' },
      { label: 'documentation', insertText: 'documentation = "$1"', detail: 'Documentation URL' },
      { label: 'readme', insertText: 'readme = "README.md"', detail: 'Path to README' },
      { label: 'keywords', insertText: 'keywords = ["$1"]', detail: 'Crate search keywords (max 5)' },
      { label: 'categories', insertText: 'categories = ["$1"]', detail: 'Crates.io categories' },
      { label: 'publish', insertText: 'publish = ${1|true,false|}', detail: 'Whether to publish to crates.io' },
      { label: 'rust-version', insertText: 'rust-version = "$1"', detail: 'Minimum supported Rust version (MSRV)' },
    ],
    'profile.release': [
      { label: 'opt-level', insertText: 'opt-level = ${1|3,2,1,0,"s","z"|}', detail: 'Optimization level' },
      { label: 'debug', insertText: 'debug = ${1|false,true|}', detail: 'Include debug info' },
      { label: 'lto', insertText: 'lto = ${1|true,false,"thin","fat"|}', detail: 'Link-time optimization' },
      { label: 'codegen-units', insertText: 'codegen-units = 1', detail: 'Number of codegen units' },
      { label: 'panic', insertText: 'panic = "${1|unwind,abort|}"', detail: 'Panic strategy' },
      { label: 'strip', insertText: 'strip = ${1|true,false|}', detail: 'Strip debug symbols' },
    ],
    workspace: [
      { label: 'members', insertText: 'members = ["$1"]', detail: 'Workspace member crates' },
      { label: 'exclude', insertText: 'exclude = ["$1"]', detail: 'Paths to exclude from workspace' },
      { label: 'resolver', insertText: 'resolver = "2"', detail: 'Dependency resolver version' },
    ],
  },
};

const PYPROJECT_SCHEMA: Schema = {
  sections: [
    { label: '[build-system]', detail: 'Build backend configuration (PEP 517)' },
    { label: '[project]', detail: 'Project metadata (PEP 621)' },
    { label: '[tool.poetry]', detail: 'Poetry package metadata' },
    { label: '[tool.poetry.dependencies]', detail: 'Poetry runtime dependencies' },
    { label: '[tool.poetry.dev-dependencies]', detail: 'Poetry dev dependencies' },
    { label: '[tool.black]', detail: 'Black formatter config' },
    { label: '[tool.ruff]', detail: 'Ruff linter config' },
    { label: '[tool.ruff.lint]', detail: 'Ruff lint rules' },
    { label: '[tool.mypy]', detail: 'Mypy type checker config' },
    { label: '[tool.pytest.ini_options]', detail: 'Pytest configuration' },
    { label: '[tool.coverage.run]', detail: 'Coverage.py run config' },
    { label: '[tool.coverage.report]', detail: 'Coverage.py report config' },
    { label: '[tool.isort]', detail: 'isort import sorter config' },
  ],
  keys: {
    'build-system': [
      { label: 'requires', insertText: 'requires = ["$1"]', detail: 'Build dependencies' },
      { label: 'build-backend', insertText: 'build-backend = "$1"', detail: 'PEP 517 build backend' },
    ],
    project: [
      { label: 'name', insertText: 'name = "$1"', detail: 'Package name' },
      { label: 'version', insertText: 'version = "$1"', detail: 'Package version' },
      { label: 'description', insertText: 'description = "$1"', detail: 'Short description' },
      { label: 'readme', insertText: 'readme = "README.md"', detail: 'Path to README' },
      { label: 'requires-python', insertText: 'requires-python = ">=$1"', detail: 'Minimum Python version' },
      { label: 'license', insertText: 'license = {text = "$1"}', detail: 'License expression or file' },
      { label: 'authors', insertText: 'authors = [\n  {name = "$1", email = "$2"}\n]', detail: 'Project authors' },
      { label: 'dependencies', insertText: 'dependencies = [\n  "$1"\n]', detail: 'Runtime dependencies (PEP 508)' },
      { label: 'keywords', insertText: 'keywords = ["$1"]', detail: 'Search keywords' },
      { label: 'classifiers', insertText: 'classifiers = [\n  "$1"\n]', detail: 'PyPI classifiers' },
      { label: 'dynamic', insertText: 'dynamic = ["$1"]', detail: 'Dynamically determined fields' },
    ],
    'tool.black': [
      { label: 'line-length', insertText: 'line-length = ${1:88}', detail: 'Max line length' },
      { label: 'target-version', insertText: 'target-version = ["$1"]', detail: 'Python versions to target' },
      { label: 'skip-string-normalization', insertText: 'skip-string-normalization = ${1|false,true|}', detail: 'Disable string quote normalization' },
      { label: 'include', insertText: 'include = "$1"', detail: 'Files to include (regex)' },
      { label: 'exclude', insertText: 'exclude = "$1"', detail: 'Files to exclude (regex)' },
    ],
    'tool.ruff': [
      { label: 'line-length', insertText: 'line-length = ${1:88}', detail: 'Max line length' },
      { label: 'target-version', insertText: 'target-version = "$1"', detail: 'Target Python version' },
      { label: 'exclude', insertText: 'exclude = ["$1"]', detail: 'Files/dirs to exclude' },
    ],
    'tool.ruff.lint': [
      { label: 'select', insertText: 'select = ["$1"]', detail: 'Rule codes to enable' },
      { label: 'ignore', insertText: 'ignore = ["$1"]', detail: 'Rule codes to ignore' },
      { label: 'fixable', insertText: 'fixable = ["$1"]', detail: 'Rules that can be auto-fixed' },
    ],
    'tool.mypy': [
      { label: 'python_version', insertText: 'python_version = "$1"', detail: 'Python version for type checking' },
      { label: 'strict', insertText: 'strict = ${1|true,false|}', detail: 'Enable all strict flags' },
      { label: 'warn_return_any', insertText: 'warn_return_any = ${1|true,false|}', detail: 'Warn on functions returning Any' },
      { label: 'ignore_missing_imports', insertText: 'ignore_missing_imports = ${1|true,false|}', detail: 'Silence missing stub errors' },
    ],
    'tool.pytest.ini_options': [
      { label: 'testpaths', insertText: 'testpaths = ["$1"]', detail: 'Directories to search for tests' },
      { label: 'addopts', insertText: 'addopts = "$1"', detail: 'Extra CLI args for pytest' },
      { label: 'filterwarnings', insertText: 'filterwarnings = ["$1"]', detail: 'Warning filters' },
      { label: 'markers', insertText: 'markers = [\n  "$1: $2"\n]', detail: 'Custom test markers' },
    ],
  },
};

const VALUE_SNIPPETS: SchemaKey[] = [
  { label: 'true', kind: vscode.CompletionItemKind.Value },
  { label: 'false', kind: vscode.CompletionItemKind.Value },
  {
    label: 'datetime',
    insertText: '${1:1979-05-27}T${2:07:32:00}Z',
    detail: 'RFC 3339 offset datetime',
    kind: vscode.CompletionItemKind.Value,
  },
  {
    label: 'date',
    insertText: '${1:1979-05-27}',
    detail: 'Local date',
    kind: vscode.CompletionItemKind.Value,
  },
  {
    label: 'array',
    insertText: '[$1]',
    detail: 'Inline array',
    kind: vscode.CompletionItemKind.Value,
  },
  {
    label: 'inline-table',
    insertText: '{ $1 }',
    detail: 'Inline table',
    kind: vscode.CompletionItemKind.Value,
  },
];

function getSchema(fileName: string): Schema | null {
  if (fileName === 'Cargo.toml') return CARGO_SCHEMA;
  if (fileName === 'pyproject.toml') return PYPROJECT_SCHEMA;
  return null;
}

function getCurrentSection(document: vscode.TextDocument, position: vscode.Position): string | null {
  for (let i = position.line - 1; i >= 0; i--) {
    const line = document.lineAt(i).text.trim();
    let match = line.match(/^\[\[([^\[\]]+)\]\]/);
    if (match) return match[1].trim();
    match = line.match(/^\[([^\[\]]+)\]/);
    if (match) return match[1].trim();
  }
  return null;
}

function makeItem(key: SchemaKey): vscode.CompletionItem {
  const item = new vscode.CompletionItem(key.label, key.kind ?? vscode.CompletionItemKind.Field);
  if (key.insertText) item.insertText = new vscode.SnippetString(key.insertText);
  if (key.detail) item.detail = key.detail;
  return item;
}

export function activate(context: vscode.ExtensionContext): void {
  const provider = vscode.languages.registerCompletionItemProvider(
    { language: 'toml' },
    {
      provideCompletionItems(document: vscode.TextDocument, position: vscode.Position) {
        const fileName = path.basename(document.fileName);
        const schema = getSchema(fileName);
        const linePrefix = document.lineAt(position).text.substring(0, position.character);
        const items: vscode.CompletionItem[] = [];

        // Section header completions: line starts with [
        if (/^\s*\[/.test(linePrefix) && schema) {
          const lineStart = new vscode.Position(position.line, 0);
          return schema.sections.map(s => {
            const item = new vscode.CompletionItem(s.label, vscode.CompletionItemKind.Module);
            if (s.detail) item.detail = s.detail;
            item.insertText = s.label;
            item.range = new vscode.Range(lineStart, position);
            return item;
          });
        }

        // Key completions: start of line (user typing a key)
        if (/^\s*[A-Za-z0-9_-]*$/.test(linePrefix) && schema) {
          const section = getCurrentSection(document, position);
          if (section && schema.keys[section]) {
            items.push(...schema.keys[section].map(makeItem));
          }
        }

        // Value completions: after =
        if (/=\s*$/.test(linePrefix)) {
          items.push(...VALUE_SNIPPETS.map(makeItem));
        }

        return items;
      },
    },
    '[', '=', ' '
  );

  context.subscriptions.push(provider);
}

export function deactivate(): void {}
