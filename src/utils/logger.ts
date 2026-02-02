import winston from 'winston'
import DailyRotateFile from 'winston-daily-rotate-file'
import path from 'path'

const logDir = path.join(process.cwd(), 'logs')

const dailyRotateFileTransport = new DailyRotateFile({
  filename: 'log-%DATE%.log',
  datePattern: 'YYYY-MM-DD',
  dirname: logDir,
  maxFiles: '30d',
  zippedArchive: false
})

export const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.printf(
      ({ timestamp, level, message }) =>
        `[${timestamp}] ${level.toUpperCase()}: ${message}`
    )
  ),
  transports: [
    dailyRotateFileTransport,
    new winston.transports.Console()
  ]
})
