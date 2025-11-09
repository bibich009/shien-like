import axios from 'axios';

const NANOBANANA_API_KEY = process.env.NANOBANANA_API_KEY;
const NANOBANANA_API_URL = process.env.NANOBANANA_API_URL || 'https://api.nanobanana.io/v1';

interface TryOnRequest {
  userImageBase64: string;
  garmentImageUrl: string;
  category?: 'tops' | 'bottoms' | 'dresses' | 'full-body';
}

interface TryOnResponse {
  success: boolean;
  resultImageUrl?: string;
  resultImageBase64?: string;
  error?: string;
  jobId?: string;
}

export class NanobananaAPI {
  private apiKey: string;
  private apiUrl: string;

  constructor(apiKey?: string, apiUrl?: string) {
    this.apiKey = apiKey || NANOBANANA_API_KEY || '';
    this.apiUrl = apiUrl || NANOBANANA_API_URL;
  }

  async tryOn(request: TryOnRequest): Promise<TryOnResponse> {
    try {
      const response = await axios.post(
        `${this.apiUrl}/try-on`,
        {
          user_image: request.userImageBase64,
          garment_image: request.garmentImageUrl,
          category: request.category || 'tops',
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
          },
          timeout: 60000, // 60 seconds
        }
      );

      return {
        success: true,
        resultImageUrl: response.data.result_url,
        resultImageBase64: response.data.result_image,
        jobId: response.data.job_id,
      };
    } catch (error: any) {
      console.error('Nanobanana API Error:', error);
      return {
        success: false,
        error: error.response?.data?.error || error.message || 'Try-on failed',
      };
    }
  }

  async checkStatus(jobId: string): Promise<TryOnResponse> {
    try {
      const response = await axios.get(
        `${this.apiUrl}/try-on/status/${jobId}`,
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
          },
        }
      );

      return {
        success: response.data.status === 'completed',
        resultImageUrl: response.data.result_url,
        resultImageBase64: response.data.result_image,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'Status check failed',
      };
    }
  }

  convertImageToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        // Remove data URL prefix if present
        const base64Data = base64.split(',')[1] || base64;
        resolve(base64Data);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }
}

export const nanobananaAPI = new NanobananaAPI();
