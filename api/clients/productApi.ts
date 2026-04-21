import { BaseApi } from "./baseApi.js";

export class ProductApi extends BaseApi{
    async getAllProduct(endpoint:string){
        return await this.get(endpoint);
    }

    async getSingleProduct(endpoint:string, objectId:string){
        return await this.get(endpoint+'/'+objectId);
    }

    async addProduct(endpoint:string,data:any,headers:Record<string,string>){
        return await this.post(endpoint,{data:data,headers:headers});
    }
}