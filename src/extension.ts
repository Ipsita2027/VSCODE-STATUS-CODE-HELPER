// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';
import { StatusTreeProvider } from './StatusTreeProvider';

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {

	const provider=new StatusTreeProvider();

	vscode.window.registerTreeDataProvider(
		"httpStatusView",
		provider
	);


	const copyCommand=vscode.commands.registerCommand("httpStatus.copy",async (code:number)=>{
		const text=`res.send(${code})`;
		await vscode.env.clipboard.writeText(text);
		vscode.window.showInformationMessage(`${text} copied to clipboard`);
	});
	// Use the console to output diagnostic information (console.log) and errors (console.error)
	// This line of code will only be executed once when your extension is activated
	console.log('Congratulations, your extension "vscode-status-code-helper" is now active!');

	// The command has been defined in the package.json file
	// Now provide the implementation of the command with registerCommand
	// The commandId parameter must match the command field in package.json
	const disposable = vscode.commands.registerCommand('vscode-status-code-helper.helloWorld', () => {
		// The code you place here will be executed every time your command is executed
		// Display a message box to the user
		vscode.window.showInformationMessage('Hello World from http-status-code-helper!');
	});

	context.subscriptions.push(disposable);
	context.subscriptions.push(copyCommand);
}

// This method is called when your extension is deactivated
export function deactivate() {}
