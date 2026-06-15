import rateLimit from 'express-rate-limit';

export const leadRateLimit = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutes
  max: 5, // Limit each IP to 5 lead submissions per windowMs
  message: {
    success: false,
    error: 'Too many requests. Please try again in 10 minutes.',
  },
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});
