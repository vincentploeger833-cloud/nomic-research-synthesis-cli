/**
 * Command and input parsing utilities
 */

export interface ParsedCommand {
  command: string;
  args: string[];
  flags: Map<string, string | boolean>;
}

export class Parser {
  static parseCommand(input: string): ParsedCommand {
    const parts = input.trim().split(/\s+/);
    const command = parts[0].toLowerCase();
    const args: string[] = [];
    const flags = new Map<string, string | boolean>();

    for (let i = 1; i < parts.length; i++) {
      const part = parts[i];

      if (part.startsWith('--')) {
        const [key, value] = part.substring(2).split('=');
        flags.set(key, value || true);
      } else if (part.startsWith('-')) {
        flags.set(part.substring(1), true);
      } else {
        args.push(part);
      }
    }

    return { command, args, flags };
  }

  static parseQuery(query: string): { keywords: string[]; filters: Map<string, string> } {
    const filters = new Map<string, string>();
    const keywords: string[] = [];

    const parts = query.split(/\s+/);

    for (const part of parts) {
      if (part.includes(':')) {
        const [key, value] = part.split(':');
        filters.set(key, value);
      } else {
        keywords.push(part);
      }
    }

    return { keywords, filters };
  }

  static escapeString(str: string): string {
    return str
      .replace(/\\/g, '\\\\')
      .replace(/"/g, '\\"')
      .replace(/\n/g, '\\n')
      .replace(/\r/g, '\\r')
      .replace(/\t/g, '\\t');
  }

  static unescapeString(str: string): string {
    return str
      .replace(/\\"/g, '"')
      .replace(/\\n/g, '\n')
      .replace(/\\r/g, '\r')
      .replace(/\\t/g, '\t')
      .replace(/\\\\/g, '\\');
  }

  static extractMentions(text: string): string[] {
    const mentionRegex = /@(\w+)/g;
    const matches = text.match(mentionRegex) || [];
    return matches.map((m) => m.substring(1));
  }

  static extractHashtags(text: string): string[] {
    const hashtagRegex = /#(\w+)/g;
    const matches = text.match(hashtagRegex) || [];
    return matches.map((m) => m.substring(1));
  }

  static extractUrls(text: string): string[] {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return text.match(urlRegex) || [];
  }

  static parseJsonSafe(jsonString: string): any | null {
    try {
      return JSON.parse(jsonString);
    } catch (error) {
      return null;
    }
  }

  static truncate(text: string, maxLength: number, suffix: string = '...'): string {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength - suffix.length) + suffix;
  }

  static toCamelCase(str: string): string {
    return str
      .replace(/[-_\s](.)/g, (_, char) => char.toUpperCase())
      .replace(/^(.)/, (char) => char.toLowerCase());
  }

  static toKebabCase(str: string): string {
    return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
  }
}