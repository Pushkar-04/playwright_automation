import path from "path";
import fs from 'fs';
import 'dotenv/config';
import process from "process";

type config={
    baseURL:string,
    userName:string,
    password:string
}
export class EnvironmentConfigManager{

    private static environmentCongigManager: EnvironmentConfigManager;
    private  config!: config;

    constructor(){
        const env = process.env.TEST_ENV|| 'qa';
        const filePath = path.resolve(`config/${env}.json`);
        const file = fs.readFileSync(filePath,'utf-8');
        this.config = JSON.parse(file);
    }

    static getInstance():EnvironmentConfigManager{
        if(!EnvironmentConfigManager.environmentCongigManager){
            EnvironmentConfigManager.environmentCongigManager = new EnvironmentConfigManager();
        }
        return this.environmentCongigManager;
    }
     getProperty(property:keyof config){
        return this.config[property];
    }
    getAll(){
        return this.config;
    }

}