# Publishing Checklist

## 1) One-time setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a VS Code Marketplace publisher (Azure DevOps).
3. Generate a Personal Access Token (PAT) with Marketplace manage permissions.
4. Update `package.json`:
   - `publisher`: your real publisher id
   - `repository`: your GitHub repo URL
   - `homepage`: your project page
   - `bugs`: your issue tracker URL

## 2) Validate locally

```bash
npm run compile
npm run package
```

Install and smoke test:

```bash
code --install-extension leetcode-browser-in-vscode-0.0.1.vsix
```

## 3) Publish

Login once:

```bash
npx @vscode/vsce login <your-publisher>
```

Publish:

```bash
npm run publish:vsce
```

## 4) Versioning

Update version before each release:

```bash
npm version patch
```

Then rebuild and publish.
