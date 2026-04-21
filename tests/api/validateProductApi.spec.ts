import { expect, test} from "@playwright/test";
import { ProductApi } from "../../api/clients/productApi.js";
import {Ajv} from "ajv";
import productSchema from '../../api/schema/allProductsSchema.json' with { type: 'json' };
let productApi: ProductApi;
let ajv:any;

test.describe('validate get endpoints of products', ()=>{

    test.beforeAll('set up the test',async()=>{
        productApi = new ProductApi();
        ajv = new Ajv();
        await productApi.init('https://api.restful-api.dev');
    })

    test.afterAll('tear down of spec', async()=>{
       await  productApi.dispose();
    })

    test('validate all product returns', async()=>{
        const response = await productApi.getAllProduct('/objects');
        expect(response.status()).toBe(200);
        const products = await response.json();
        // console.log(body);
        expect(Array.isArray(products)).toBeTruthy();
        expect(products.length).toBeGreaterThan(1);

        const validate = ajv.compile(productSchema);
        const isValid = validate(products);

        expect(isValid).toBeTruthy();
        const product7 = products.find((p:{id:string;})=>p.id==='7');
        console.log(product7);
        expect(product7).toBeDefined();
        expect(product7.name).toBe("Apple MacBook Pro 16");
        expect(product7.data.year).toBe(2019);
        expect(product7.data['CPU model']).toBe('Intel Core i9');

        products.forEach((product: any) => {
            expect(product).toHaveProperty('id');
            expect(product).toHaveProperty('name');
            expect(product).toHaveProperty('data');

        });


    })

});