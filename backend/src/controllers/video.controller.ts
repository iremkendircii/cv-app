import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors';
import prisma from '../config/database';
import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';
import { AuthRequest } from '../middleware/auth.middleware';

export class VideoController {
  /**
   * Upload video file for CV analysis
   * POST /api/v1/videos/analyze
   */
  static async analyzeVideo(req: Request, res: Response, next: NextFunction) {
    try {
      const authReq = req as AuthRequest;
      const userId = authReq.user?.userId;
      
      if (!userId) {
        throw new AppError('User not authenticated', 401);
      }

      const { videoBase64 } = req.body;

      if (!videoBase64) {
        throw new AppError('Video data required', 400);
      }

      // Decode base64 video
      const buffer = Buffer.from(videoBase64, 'base64');
      const videoDir = path.join(process.cwd(), 'uploads', 'videos');
      
      if (!fs.existsSync(videoDir)) {
        fs.mkdirSync(videoDir, { recursive: true });
      }

      const videoFileName = `video_${userId}_${Date.now()}.mp4`;
      const videoPath = path.join(videoDir, videoFileName);
      
      // Write video file
      fs.writeFileSync(videoPath, buffer);

      // Call Python AI service for analysis
      const analysisResult = await analyzeVideoWithAI(videoPath);

      // Save analysis result to database
      const analysis = await (prisma as any).videoAnalysis.create({
        data: {
          userId,
          videoFileName,
          videoPath,
          confidenceScore: analysisResult.communication_score,
          clarityScore: analysisResult.clarity.clarity_score,
          confidenceAnalysis: JSON.stringify(analysisResult.confidence),
          clarityAnalysis: JSON.stringify(analysisResult.clarity),
          keywordAnalysis: JSON.stringify(analysisResult.keywords),
          transcriptText: analysisResult.transcript || null,
          overallFeedback: analysisResult.overall_feedback || null,
        },
      });

      // Clean up video file after analysis (optional - keep for production use)
      // fs.unlinkSync(videoPath);

      res.status(200).json({
        success: true,
        data: {
          analysisId: analysis.id,
          communicationScore: Number(analysis.confidenceScore),
          clarityScore: Number(analysis.clarityScore),
          confidence: JSON.parse(analysis.confidenceAnalysis || '{}'),
          clarity: JSON.parse(analysis.clarityAnalysis || '{}'),
          keywords: JSON.parse(analysis.keywordAnalysis || '[]'),
          transcript: analysis.transcriptText || null,
          overallFeedback: analysis.overallFeedback || null,
          overallScore: analysisResult.overall_score ?? null,
          presentationScore: analysisResult.presentation_score ?? null,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get analysis results by ID
   * GET /api/v1/videos/analysis/:analysisId
   */
  static async getAnalysis(req: Request, res: Response, next: NextFunction) {
    try {
      const authReq = req as AuthRequest;
      const userId = authReq.user?.userId;
      
      if (!userId) {
        throw new AppError('User not authenticated', 401);
      }

      const { analysisId } = req.params;

      const analysis = await (prisma as any).videoAnalysis.findUnique({
        where: { id: analysisId },
      });

      if (!analysis) {
        throw new AppError('Analysis not found', 404);
      }

      if (analysis.userId !== userId) {
        throw new AppError('Unauthorized', 403);
      }

      res.status(200).json({
        success: true,
        data: {
          analysisId: analysis.id,
          communicationScore: Number(analysis.confidenceScore),
          clarityScore: Number(analysis.clarityScore),
          confidence: JSON.parse(analysis.confidenceAnalysis || '{}'),
          clarity: JSON.parse(analysis.clarityAnalysis || '{}'),
          keywords: JSON.parse(analysis.keywordAnalysis || '[]'),
          createdAt: analysis.createdAt,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get user's video analyses
   * GET /api/v1/videos/my-analyses
   */
  static async getMyAnalyses(req: Request, res: Response, next: NextFunction) {
    try {
      const authReq = req as AuthRequest;
      const userId = authReq.user?.userId;
      
      if (!userId) {
        throw new AppError('User not authenticated', 401);
      }

      const analyses = await (prisma as any).videoAnalysis.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        take: 10,
      });

      res.status(200).json({
        success: true,
        data: analyses.map((analysis: any) => ({
          analysisId: analysis.id,
          communicationScore: Number(analysis.confidenceScore),
          clarityScore: Number(analysis.clarityScore),
          createdAt: analysis.createdAt,
        })),
      });
    } catch (error) {
      next(error);
    }
  }

  static async getUserAnalyses(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.params;
      if (!userId) {
        throw new AppError('User ID is required', 400);
      }

      const analyses = await (prisma as any).videoAnalysis.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        take: 10,
      });

      res.status(200).json({
        success: true,
        data: analyses.map((analysis: any) => ({
          analysisId: analysis.id,
          communicationScore: Number(analysis.confidenceScore),
          clarityScore: Number(analysis.clarityScore),
          createdAt: analysis.createdAt,
        })),
      });
    } catch (error) {
      next(error);
    }
  }
}


/**
 * Call Python AI service to analyze video
 * Assumes Python service is available at ai_services/src/video_analysis.py
 */
const execFileAsync = promisify(execFile);

async function analyzeVideoWithAI(videoPath: string): Promise<any> {
  try {
    const pythonBinary = process.env.PYTHON || 'python';
    const aiScriptPath = path.join(__dirname, '..', '..', '..', 'ai_services', 'src', 'video_analysis.py');

    const { stdout, stderr } = await execFileAsync(pythonBinary, [
      aiScriptPath,
      '--input',
      videoPath,
      '--model',
      'small',
    ], {
      maxBuffer: 20 * 1024 * 1024, // 20MB
      env: process.env,
    });

    if (stderr) {
      console.warn('Python AI service stderr:', stderr.toString());
    }

    const analysisResult = JSON.parse(stdout.toString());

    if (analysisResult.error) {
      throw new Error(analysisResult.error);
    }

    return analysisResult;
  } catch (error: any) {
    console.error('AI analysis error:', error);
    throw new AppError('Failed to analyze video', 500);
  }
}
