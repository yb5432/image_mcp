import Database from "better-sqlite3";
export declare function getDb(): Database.Database;
export declare function seedDb(db: Database.Database): void;
export declare function getRandomImageByType(db: Database.Database, type: string): {
    id: number;
    user: string;
    type: string;
    url: string;
    description: string | null;
} | undefined;
export declare function getAvailableTypes(db: Database.Database): string[];
export declare function addImage(db: Database.Database, user: string, type: string, url: string, description: string | null): number;
