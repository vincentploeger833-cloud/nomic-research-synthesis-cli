import * as fs from 'fs';
import * as path from 'path';
import { logger } from '../utils/logger';
import { Dissertation, Translation, ResearchEvent } from '../types/index';

export class FileService {
  private dataDir: string;

  constructor() {
    this.dataDir = process.env.DATA_DIR || './data';
    this.ensureDataDirectory();
  }

  private ensureDataDirectory(): void {
    if (!fs.existsSync(this.dataDir)) {
      fs.mkdirSync(this.dataDir, { recursive: true });
    }
  }

  /**
   * Load dissertations dataset
   */
  async loadDissertations(): Promise<Dissertation[]> {
    try {
      const filePath = process.env.DISSERTATIONS_PATH || path.join(this.dataDir, 'dissertations.json');

      if (!fs.existsSync(filePath)) {
        logger.warn(`Dissertations file not found at ${filePath}`);
        return [];
      }

      const data = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(data) as Dissertation[];
    } catch (error) {
      logger.error('Failed to load dissertations', error);
      return [];
    }
  }

  /**
   * Load translations dataset
   */
  async loadTranslations(): Promise<Translation[]> {
    try {
      const filePath = process.env.TRANSLATIONS_PATH || path.join(this.dataDir, 'translations.json');

      if (!fs.existsSync(filePath)) {
        logger.warn(`Translations file not found at ${filePath}`);
        return [];
      }

      const data = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(data) as Translation[];
    } catch (error) {
      logger.error('Failed to load translations', error);
      return [];
    }
  }

  /**
   * Load events
   */
  async loadEvents(): Promise<ResearchEvent[]> {
    try {
      const filePath = process.env.EVENTS_PATH || path.join(this.dataDir, 'events.json');

      if (!fs.existsSync(filePath)) {
        return [];
      }

      const data = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(data) as ResearchEvent[];
    } catch (error) {
      logger.error('Failed to load events', error);
      return [];
    }
  }

  /**
   * Save file to workspace
   */
  async saveFile(relativePath: string, content: string | object, dir: string = 'workspace'): Promise<boolean> {
    try {
      const fullPath = path.join(dir, relativePath);
      const directory = path.dirname(fullPath);

      if (!fs.existsSync(directory)) {
        fs.mkdirSync(directory, { recursive: true });
      }

      const fileContent = typeof content === 'string' ? content : JSON.stringify(content, null, 2);
      fs.writeFileSync(fullPath, fileContent, 'utf-8');

      logger.debug(`Saved file: ${fullPath}`);
      return true;
    } catch (error) {
      logger.error(`Failed to save file: ${relativePath}`, error);
      return false;
    }
  }

  /**
   * Load file from workspace
   */
  async loadFile(relativePath: string, dir: string = 'workspace'): Promise<string | null> {
    try {
      const fullPath = path.join(dir, relativePath);

      if (!fs.existsSync(fullPath)) {
        logger.warn(`File not found: ${fullPath}`);
        return null;
      }

      return fs.readFileSync(fullPath, 'utf-8');
    } catch (error) {
      logger.error(`Failed to load file: ${relativePath}`, error);
      return null;
    }
  }

  /**
   * Load JSON file
   */
  async loadJsonFile<T>(relativePath: string, dir: string = 'workspace'): Promise<T | null> {
    try {
      const content = await this.loadFile(relativePath, dir);
      if (!content) return null;
      return JSON.parse(content) as T;
    } catch (error) {
      logger.error(`Failed to parse JSON file: ${relativePath}`, error);
      return null;
    }
  }

  /**
   * Delete file
   */
  async deleteFile(relativePath: string, dir: string = 'workspace'): Promise<boolean> {
    try {
      const fullPath = path.join(dir, relativePath);

      if (!fs.existsSync(fullPath)) {
        logger.warn(`File not found: ${fullPath}`);
        return false;
      }

      fs.unlinkSync(fullPath);
      logger.debug(`Deleted file: ${fullPath}`);
      return true;
    } catch (error) {
      logger.error(`Failed to delete file: ${relativePath}`, error);
      return false;
    }
  }

  /**
   * List files in directory
   */
  listFiles(dirPath: string = 'workspace'): string[] {
    try {
      if (!fs.existsSync(dirPath)) {
        return [];
      }

      return fs.readdirSync(dirPath, { recursive: true }).map((f) => f.toString());
    } catch (error) {
      logger.error(`Failed to list files: ${dirPath}`, error);
      return [];
    }
  }

  /**
   * Load multiple files by pattern
   */
  async loadFilesByPattern(pattern: RegExp, dir: string = 'workspace'): Promise<Map<string, string>> {
    const results = new Map<string, string>();
    const files = this.listFiles(dir);

    for (const file of files) {
      if (pattern.test(file)) {
        const content = await this.loadFile(file, dir);
        if (content) {
          results.set(file, content);
        }
      }
    }

    return results;
  }

  /**
   * Export data to CSV
   */
  async exportCsv(data: any[], filePath: string): Promise<boolean> {
    try {
      if (data.length === 0) {
        logger.warn('No data to export');
        return false;
      }

      const headers = Object.keys(data[0]);
      const rows = data.map((item) => headers.map((h) => JSON.stringify(item[h])).join(','));
      const csv = [headers.join(','), ...rows].join('\n');

      await this.saveFile(filePath, csv);
      logger.success(`Exported to CSV: ${filePath}`);
      return true;
    } catch (error) {
      logger.error('Failed to export CSV', error);
      return false;
    }
  }

  /**
   * Import data from CSV
   */
  async importCsv(filePath: string): Promise<any[] | null> {
    try {
      const content = await this.loadFile(filePath);
      if (!content) return null;

      const lines = content.split('\n').filter((l) => l.trim());
      const headers = lines[0].split(',');
      const data = lines.slice(1).map((line) => {
        const values = line.split(',');
        const obj: any = {};
        headers.forEach((h, i) => {
          obj[h] = values[i];
        });
        return obj;
      });

      return data;
    } catch (error) {
      logger.error('Failed to import CSV', error);
      return null;
    }
  }
}

export const fileService = new FileService();