import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const API_BASE = 'https://api.bugpk.com/api';

export class KuaishouApi {
  private axiosInstance: any;
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE) {
    this.baseUrl = baseUrl;
    this.init();
  }

  private init(): void {
    this.axiosInstance = axios.create({
      baseURL: this.baseUrl,
      timeout: 60000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'application/json'
      }
    });
  }

  private handleResponse(response: any): any {
    const { data } = response;
    if (data.code === 200) {
      return data;
    } else {
      throw new Error('API 错误: ' + (data.msg || data.message || '未知错误'));
    }
  }

  public async parseVideo(url: string): Promise<any> {
    try {
      if (!url) {
        throw new Error('视频链接不能为空');
      }

      if (!url.includes('kuaishou.com')) {
        throw new Error('请提供有效的快手视频链接');
      }

      const response = await this.axiosInstance.get('/kuaishou', {
        params: { url }
      });

      return this.handleResponse(response);
    } catch (error: any) {
      throw new Error('解析视频失败: ' + error.message);
    }
  }

  public async getVideoInfo(url: string): Promise<any> {
    try {
      const result = await this.parseVideo(url);
      if (!result.data) {
        throw new Error('未获取到视频信息');
      }

      return {
        code: result.code,
        msg: result.msg,
        data: {
          title: result.data.title,
          cover: result.data.cover,
          url: result.data.url
        }
      };
    } catch (error: any) {
      throw new Error('获取视频信息失败: ' + error.message);
    }
  }

  public async removeWatermark(url: string): Promise<any> {
    try {
      const result = await this.parseVideo(url);
      if (!result.data || !result.data.url) {
        throw new Error('未获取到无水印视频链接');
      }

      return {
        code: result.code,
        msg: result.msg,
        data: {
          title: result.data.title,
          cover: result.data.cover,
          originalUrl: url,
          noWatermarkUrl: result.data.url
        }
      };
    } catch (error: any) {
      throw new Error('去水印失败: ' + error.message);
    }
  }
}
