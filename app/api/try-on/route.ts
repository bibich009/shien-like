import { NextRequest, NextResponse } from 'next/server';
import { nanobananaAPI } from '@/lib/nanobanana';

export const runtime = 'nodejs';
export const maxDuration = 60; // Maximum duration of 60 seconds

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const userImage = formData.get('userImage') as File;
    const productImage = formData.get('productImage') as string;
    const category = formData.get('category') as string;

    if (!userImage || !productImage) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Convert user image to base64
    const userImageBase64 = await nanobananaAPI.convertImageToBase64(userImage);

    // Determine category for API
    let apiCategory: 'tops' | 'bottoms' | 'dresses' | 'full-body' = 'tops';
    if (category) {
      const cat = category.toLowerCase();
      if (cat.includes('dress') || cat.includes('jumpsuit')) {
        apiCategory = 'dresses';
      } else if (cat.includes('bottom') || cat.includes('pant') || cat.includes('jean') || cat.includes('skirt')) {
        apiCategory = 'bottoms';
      } else if (cat.includes('top') || cat.includes('shirt') || cat.includes('blouse')) {
        apiCategory = 'tops';
      }
    }

    // Call Nanobanana API
    const result = await nanobananaAPI.tryOn({
      userImageBase64,
      garmentImageUrl: productImage,
      category: apiCategory,
    });

    if (result.success) {
      return NextResponse.json({
        success: true,
        resultImage: result.resultImageBase64
          ? `data:image/png;base64,${result.resultImageBase64}`
          : result.resultImageUrl,
        jobId: result.jobId,
      });
    } else {
      return NextResponse.json(
        { success: false, error: result.error || 'Try-on failed' },
        { status: 500 }
      );
    }
  } catch (error: any) {
    console.error('Try-on API error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
