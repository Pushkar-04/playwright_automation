import { APIRequestContext, APIResponse, request } from "@playwright/test";

interface RequestOptions {
  headers?: Record<string, string>;
  params?: Record<string, string>;
  data?: any;
}
export class BaseApi {
  protected request!: APIRequestContext;

  async init(baseUrl: string, token?: string) {
    this.request = await request.newContext({
      baseURL: baseUrl,
      extraHTTPHeaders: {
        "Content-Type": "application/json",
        ...(token && { authorization: `Bearer ${token}` }),
      },
    });
  }

  async get(
    endpoint: string,
    options: RequestOptions = {},
  ): Promise<APIResponse> {
    return await this.request.get(endpoint, {
      headers: options.headers,
      params: options.params,
    });
  }

  async post(
    endpoint: string,
    options: RequestOptions = {},
  ): Promise<APIResponse> {
    return await this.request.post(endpoint, {
      headers: options.headers,
      params: options.params,
      data: options.data,
    });
  }

  async put(
    endpoint:string,
    options:RequestOptions={},
  ):Promise<APIResponse>{
    return await this.request.put(endpoint,{
        headers:options.headers,
        params:options.params,
        data:options.data
    })
  }

    async delete(
    endpoint:string,
    options:RequestOptions={},
  ):Promise<APIResponse>{
    return await this.request.delete(endpoint,{
        headers:options.headers,
        params:options.params,
    })
  }

  async dispose(){
    await this.request.dispose();
  }
}
