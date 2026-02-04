export class Collection<T = any> {
    private db: MezmerDB;
    private name: string;

    constructor(db: MezmerDB, name: string);

    insertOne(doc: Partial<T> & { _id?: string }): T & { _id: string };

    find(query?: Partial<T>): (T & { _id: string })[];

    findOne(query?: Partial<T>): (T & { _id: string }) | null;

    updateOne(query: Partial<T>, update: Partial<T>): (T & { _id: string }) | null;

    deleteOne(query: Partial<T>): boolean;

    count(): number;
}

export class MezmerDB {
    private filePath: string;
    private _data: Record<string, any[]>;

    constructor(filePath: string);

    collection<T = any>(name: string): Collection<T>;
}
