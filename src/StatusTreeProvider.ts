// Update StatusTreeProvider.ts
// Replace its content with:

import * as vscode from "vscode";
import { STATUS_GROUPS, StatusCode } from "./statusCodes";

export class StatusTreeProvider
  implements vscode.TreeDataProvider<vscode.TreeItem> {

  getTreeItem(element: vscode.TreeItem): vscode.TreeItem {
    return element;
  }

  getChildren(element?: vscode.TreeItem): vscode.TreeItem[] {
    // Root level → groups
    if (!element) {
      return Object.keys(STATUS_GROUPS).map(
        group =>
          new vscode.TreeItem(
            group,
            vscode.TreeItemCollapsibleState.Collapsed
          )
      );
    }

    // Group level → status codes
    type StatusGroupKeys= keyof typeof STATUS_GROUPS;
    const codes = STATUS_GROUPS[element.label as StatusGroupKeys];
    if (!codes){
      return [];
    } 

    return codes.map((code) => {
      const item = new vscode.TreeItem(
        `${code.code} ${code.label}`,
        vscode.TreeItemCollapsibleState.None
      );
      item.tooltip = code.usage;

      item.command = {
      command: "httpStatus.copy",
      title: "Copy HTTP Status",
      arguments: [code.code]
      };

      return item;
    });
  }
}