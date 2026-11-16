import nodemailer from "nodemailer";

type SmtpConfig = {
  host: string;
  port: number;
  user: string;
  password: string;
};

let pooledTransporter: ReturnType<typeof nodemailer.createTransport> | undefined;

export function getMailTransporter({ host, port, user, password }: SmtpConfig) {
  pooledTransporter ??= nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    pool: true,
    maxConnections: 2,
    maxMessages: 100,
    auth: { user, pass: password },
  });

  return pooledTransporter;
}
