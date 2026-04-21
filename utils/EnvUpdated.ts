import fs from 'fs';
import path from 'path';

export class ConfigManager<T = Record<string, unknown>> {
  private static instance: ConfigManager<any>;
  private config!: T;

  private constructor() {
    const env = process.env.TEST_ENV || 'qa';
    const filePath = path.resolve(`config/${env}.json`);

    const file = fs.readFileSync(filePath, 'utf-8');
    this.config = JSON.parse(file);
  }

  static getInstance<T>(): ConfigManager<T> {
    if (!ConfigManager.instance) {
      ConfigManager.instance = new ConfigManager<T>();
    }
    return ConfigManager.instance;
  }

  get<K extends keyof T>(key: K): T[K] {
    return this.config[key];
  }

  getAll(): T {
    return this.config;
  }
}