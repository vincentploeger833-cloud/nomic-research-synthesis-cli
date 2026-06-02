import chalk from 'chalk';

export type LogLevel = 'info' | 'success' | 'warn' | 'error' | 'debug';

class Logger {
  private logLevel: LogLevel = 'info';

  constructor() {
    this.logLevel = (process.env.LOG_LEVEL as LogLevel) || 'info';
  }

  info(message: string, data?: any): void {
    console.log(chalk.blue('ℹ'), message);
    if (data) console.log(chalk.gray(JSON.stringify(data, null, 2)));
  }

  success(message: string, data?: any): void {
    console.log(chalk.green('✓'), message);
    if (data) console.log(chalk.gray(JSON.stringify(data, null, 2)));
  }

  warn(message: string, data?: any): void {
    console.log(chalk.yellow('⚠'), message);
    if (data) console.log(chalk.gray(JSON.stringify(data, null, 2)));
  }

  error(message: string, error?: Error | any): void {
    console.log(chalk.red('✗'), message);
    if (error) {
      if (error instanceof Error) {
        console.log(chalk.red(error.message));
        if (process.env.DEBUG === 'true') console.log(chalk.red(error.stack));
      } else {
        console.log(chalk.red(JSON.stringify(error, null, 2)));
      }
    }
  }

  debug(message: string, data?: any): void {
    if (process.env.DEBUG === 'true' || this.logLevel === 'debug') {
      console.log(chalk.gray('◇'), message);
      if (data) console.log(chalk.gray(JSON.stringify(data, null, 2)));
    }
  }

  section(title: string): void {
    console.log(chalk.bold.cyan('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━'));
    console.log(chalk.bold.cyan(title));
    console.log(chalk.bold.cyan('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n'));
  }

  table(data: any): void {
    console.table(data);
  }

  clear(): void {
    console.clear();
  }
}

export const logger = new Logger();