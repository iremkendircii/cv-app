import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth.service';
import { AppError } from '../utils/errors';
import { validateLogin, validateSignup } from '../validators/auth.validator';

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      console.log('[AUTH] Register request received:', { email: req.body.email, role: req.body.role });
      const { error, value } = validateSignup(req.body);
      if (error) {
        console.log('[AUTH] Register validation failed:', error.details[0].message);
        throw new AppError(error.details[0].message, 422, 'VALIDATION_ERROR');
      }

      const { email, password, role } = value;
      console.log('[AUTH] Register validation passed, calling authService...');
      const result = await this.authService.signup(email, password, role);
      console.log('[AUTH] Register successful, sending response');

      res.status(201).json({
        success: true,
        data: result,
        message: 'User registered successfully',
      });
    } catch (err) {
      console.error('[AUTH] Register error:', err);
      next(err);
    }
  };

  login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      console.log('[AUTH] Login request received:', { email: req.body.email });
      const { error, value } = validateLogin(req.body);
      if (error) {
        console.log('[AUTH] Login validation failed:', error.details[0].message);
        throw new AppError(error.details[0].message, 422, 'VALIDATION_ERROR');
      }

      const { email, password } = value;
      console.log('[AUTH] Login validation passed, calling authService...');
      const result = await this.authService.login(email, password);
      console.log('[AUTH] Login successful, sending response');

      res.json({
        success: true,
        data: result,
        message: 'Login successful',
      });
    } catch (err) {
      console.error('[AUTH] Login error:', err);
      next(err);
    }
  };

  refreshToken = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        throw new AppError('Refresh token required', 422, 'VALIDATION_ERROR');
      }

      const result = await this.authService.refreshToken(refreshToken);

      res.json({
        success: true,
        data: result,
        message: 'Token refreshed successfully',
      });
    } catch (err) {
      next(err);
    }
  };

  logout = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { refreshToken } = req.body;
      await this.authService.logout(refreshToken);

      res.json({
        success: true,
        message: 'Logout successful',
      });
    } catch (err) {
      next(err);
    }
  };
}

