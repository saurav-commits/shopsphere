import winston from 'winston';

const { combine, timestamp, printf, colorize, errors, json } = winston.format;

const isProduction = process.env.NODE_ENV === "production";

const developmentFormat = printf(
  ({ timestamp, level, message, service, stack, ...meta }) => {
    const metadata =
      Object.keys(meta).length > 0
        ? ` ${JSON.stringify(meta, null, 2)}`
        : "";

    return `${timestamp} [${service}] ${level}: ${
      stack ?? message
    }${metadata}`;
  }
);

export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || "info",

  defaultMeta: {
    service: "shopsphere",
  },

  format: isProduction
    ? combine(timestamp(), errors({ stack: true }), json())
    : combine(
        colorize(),
        timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
        errors({ stack: true }),
          developmentFormat
        ),

  transports: [new winston.transports.Console()],

  exceptionHandlers: [
    new winston.transports.Console(),
  ],

  rejectionHandlers: [
    new winston.transports.Console(),
  ],

  exitOnError: false,
});


export const createLogger = (service: string) => 
  logger.child({
    service,
});

