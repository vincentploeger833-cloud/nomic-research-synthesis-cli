import chalk from 'chalk';
import { SearchResult, ResearchThread, Variable, Reference } from '../types/index';

export class Formatter {
  static formatSearchResults(results: SearchResult[]): string {
    if (results.length === 0) return chalk.yellow('No results found');

    let output = '\n';
    results.forEach((result, index) => {
      output += chalk.bold(`${index + 1}. ${result.item.title}\n`);
      output += chalk.gray(`Type: ${result.resultType} | Score: ${result.relevanceScore.toFixed(2)}\n`);

      if (result.resultType === 'dissertation') {
        const diss = result.item as any;
        output += chalk.dim(`Author: ${diss.author} (${diss.year})\n`);
      }

      output += '\n';
    });

    return output;
  }

  static formatThread(thread: ResearchThread): string {
    let output = '\n';
    output += chalk.bold.cyan(`Thread: ${thread.title}\n`);
    output += chalk.gray(`ID: ${thread.id}\n`);
    output += chalk.gray(`Status: ${thread.status}\n`);
    output += chalk.gray(`Created: ${new Date(thread.createdAt).toLocaleDateString()}\n`);

    if (thread.description) {
      output += chalk.italic(`\n${thread.description}\n`);
    }

    if (thread.variables.length > 0) {
      output += chalk.bold('\nVariables:\n');
      thread.variables.forEach((v) => {
        output += chalk.gray(`  • ${v.name} (${v.impact} impact)\n`);
      });
    }

    if (thread.sources.length > 0) {
      output += chalk.bold('\nSources:\n');
      thread.sources.slice(0, 5).forEach((s) => {
        output += chalk.gray(`  • ${s.title} (${s.relevance}% relevant)\n`);
      });
      if (thread.sources.length > 5) {
        output += chalk.gray(`  ... and ${thread.sources.length - 5} more\n`);
      }
    }

    output += '\n';
    return output;
  }

  static formatVariables(variables: Variable[]): string {
    if (variables.length === 0) return chalk.yellow('No variables tracked');

    let output = chalk.bold('\nKey Variables:\n');
    variables.forEach((v) => {
      output += chalk.cyan(`▸ ${v.name}\n`);
      output += chalk.gray(`  Impact: ${v.impact}\n`);
      if (v.observations.length > 0) {
        output += chalk.gray(`  Observations: ${v.observations.join(', ')}\n`);
      }
    });

    return output;
  }

  static formatReferences(references: Reference[]): string {
    if (references.length === 0) return chalk.yellow('No references');

    let output = chalk.bold('\nReferences:\n');
    references.slice(0, 10).forEach((ref, idx) => {
      output += chalk.cyan(`${idx + 1}. [${ref.sourceType}] ${ref.title}\n`);
      output += chalk.gray(`   Relevance: ${ref.relevance}%\n`);
    });

    if (references.length > 10) {
      output += chalk.gray(`\n... and ${references.length - 10} more\n`);
    }

    return output;
  }

  static formatBreadcrumb(path: string[]): string {
    return chalk.dim(path.join(' › '));
  }

  static createBox(title: string, content: string): string {
    const width = Math.min(80, process.stdout.columns || 80);
    const lines = content.split('\n');
    const maxLineLength = Math.max(...lines.map((l) => l.length), title.length + 4);
    const boxWidth = Math.min(width, maxLineLength + 4);

    let box = chalk.bold.cyan('┌' + '─'.repeat(boxWidth - 2) + '┐\n');
    box += chalk.bold.cyan('│ ') + chalk.bold(title) + ' '.repeat(boxWidth - title.length - 3) + chalk.bold.cyan('│\n');
    box += chalk.bold.cyan('├' + '─'.repeat(boxWidth - 2) + '┤\n');

    lines.forEach((line) => {
      const padding = boxWidth - line.length - 3;
      box += chalk.cyan('│ ') + line + ' '.repeat(Math.max(0, padding)) + chalk.cyan('│\n');
    });

    box += chalk.bold.cyan('└' + '─'.repeat(boxWidth - 2) + '┘\n');

    return box;
  }

  static formatList(items: string[], title?: string): string {
    let output = title ? chalk.bold(`${title}\n`) : '';
    items.forEach((item) => {
      output += chalk.gray(`  • ${item}\n`);
    });
    return output;
  }
}