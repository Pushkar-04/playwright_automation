import path from "path";
import fs from 'fs';
import 'dotenv/config';
export class TestDataManager{

    static getData<T>(testData:string):T{
        const env = process.env.TEST_ENV || "qa";
        console.log("env read is : "+ env);
        const filePath = path.resolve(`test-data/${env}/${testData}.json`);
        const file = fs.readFileSync(filePath,'utf-8');
        return JSON.parse(file);
    }
}