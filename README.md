# LeetCode Browser for VS Code

Open LeetCode inside a real editor tab in VS Code so you can sign in, browse problems, and solve questions without leaving your workspace.

## Features

- Opens LeetCode in a VS Code browser editor tab.
- Supports normal LeetCode usage: login, navigation, and problem solving.
- Adds quick commands:
  - `LeetCode Browser: Open Problemset`
  - `LeetCode Browser: Open Home`
- Adds a status bar shortcut: `LeetCode`.
- Enables integrated browser mode automatically (configurable) for better compatibility with modern auth flows.

## Commands

- `leetcodeBrowser.openProblemset`: Open `https://leetcode.com/problemset/`
- `leetcodeBrowser.openHome`: Open `https://leetcode.com/`

## Extension Settings

- `leetcodeBrowser.autoEnableIntegratedBrowser`  
  Default: `true`  
  Auto-enables `simpleBrowser.useIntegratedBrowser` for better site compatibility.

- `leetcodeBrowser.defaultUrl`  
  Default: `https://leetcode.com/problemset/`  
  Controls what URL opens for the problemset command.

- `leetcodeBrowser.openOnStartup`  
  Default: `false`  
  Auto-opens LeetCode when the extension activates.

## How It Works

This extension calls VS Code's built-in Simple Browser API (`simpleBrowser.api.open`) to open LeetCode as an editor tab. If that is unavailable, it falls back to `simpleBrowser.show`, then to the external browser as a final fallback.

## Development

```bash
npm install
npm run compile
```

Run in debug:

1. Open this project in VS Code.
2. Press `F5` to launch an Extension Development Host.
3. Run `LeetCode Browser: Open Problemset`.

## Packaging

```bash
npm run package
```

Output:

- `leetcode-browser-in-vscode-<version>.vsix`

## Publishing Notes

Before publishing to the VS Code Marketplace:

1. Set the correct `publisher` in `package.json`.
2. (Recommended) Add `repository`, `bugs`, and `homepage` fields in `package.json`.
3. Create a publisher in Azure DevOps and login:
   - `npx @vscode/vsce login <publisher>`
4. Publish:
   - `npm run publish:vsce`

More details: see `PUBLISHING.md`.

## License

MIT - see `LICENSE`.
