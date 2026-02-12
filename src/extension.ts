import * as vscode from 'vscode';

const OPEN_API_COMMAND = 'simpleBrowser.api.open';
const OPEN_FALLBACK_COMMAND = 'simpleBrowser.show';
const LEETCODE_HOME = 'https://leetcode.com/';
const LEETCODE_PROBLEMSET = 'https://leetcode.com/problemset/';

export function activate(context: vscode.ExtensionContext) {
  context.subscriptions.push(
    vscode.commands.registerCommand('leetcodeBrowser.openProblemset', async () => {
      const config = vscode.workspace.getConfiguration('leetcodeBrowser');
      const defaultUrl = config.get<string>('defaultUrl', LEETCODE_PROBLEMSET);
      await openLeetCode(defaultUrl);
    }),
    vscode.commands.registerCommand('leetcodeBrowser.openHome', async () => {
      await openLeetCode(LEETCODE_HOME);
    })
  );

  const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 100);
  statusBarItem.command = 'leetcodeBrowser.openProblemset';
  statusBarItem.text = '$(globe) LeetCode';
  statusBarItem.tooltip = 'Open LeetCode in a VS Code browser tab';
  statusBarItem.show();
  context.subscriptions.push(statusBarItem);

  const config = vscode.workspace.getConfiguration('leetcodeBrowser');
  const openOnStartup = config.get<boolean>('openOnStartup', false);
  if (openOnStartup) {
    const defaultUrl = config.get<string>('defaultUrl', LEETCODE_PROBLEMSET);
    void openLeetCode(defaultUrl);
  }
}

async function openLeetCode(rawUrl: string): Promise<void> {
  const url = normalizeLeetCodeUrl(rawUrl);
  await maybeEnableIntegratedBrowser();

  const options = {
    preserveFocus: false,
    viewColumn: vscode.ViewColumn.Active
  };

  try {
    await vscode.commands.executeCommand(OPEN_API_COMMAND, url, options);
    return;
  } catch (apiError) {
    try {
      await vscode.commands.executeCommand(OPEN_FALLBACK_COMMAND, url, options);
      return;
    } catch (fallbackError) {
      await vscode.env.openExternal(vscode.Uri.parse(url));
      const message = [
        `Couldn't open LeetCode in an editor tab.`,
        `Opened externally instead.`,
        `API error: ${toErrorMessage(apiError)}`,
        `Fallback error: ${toErrorMessage(fallbackError)}`
      ].join('\n');
      void vscode.window.showWarningMessage(message);
    }
  }
}

async function maybeEnableIntegratedBrowser(): Promise<void> {
  const config = vscode.workspace.getConfiguration('leetcodeBrowser');
  const shouldEnable = config.get<boolean>('autoEnableIntegratedBrowser', true);
  if (!shouldEnable) {
    return;
  }

  const simpleBrowserConfig = vscode.workspace.getConfiguration('simpleBrowser');
  const isEnabled = simpleBrowserConfig.get<boolean>('useIntegratedBrowser');
  if (isEnabled) {
    return;
  }

  try {
    await simpleBrowserConfig.update(
      'useIntegratedBrowser',
      true,
      vscode.ConfigurationTarget.Global
    );
  } catch {
    const action = 'Open Settings';
    const selection = await vscode.window.showInformationMessage(
      'For full LeetCode compatibility, enable "Simple Browser: Use Integrated Browser".',
      action
    );
    if (selection === action) {
      await vscode.commands.executeCommand(
        'workbench.action.openSettings',
        'simpleBrowser.useIntegratedBrowser'
      );
    }
  }
}

function normalizeLeetCodeUrl(rawUrl: string): string {
  const fallback = LEETCODE_PROBLEMSET;
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return fallback;
  }

  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    return parsed.toString();
  } catch {
    return fallback;
  }
}

function toErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  return String(error);
}

export function deactivate() {
  // No-op
}
