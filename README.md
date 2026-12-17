<div align="center">

# Nova International

**Bilingual (English / Japanese) company website for Nova International Co., Ltd. 株式会社, based in Oyama, Tochigi, Japan**

[**Live site →  thenovainternational.com**](https://www.thenovainternational.com/)

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

</div>

## Overview

Nova International connects international talent with employment in Japan and supports Japanese companies that hire foreign workers. This website presents its services: recruitment and staffing, Specified Skilled Worker (SSW) support, housing, visa guidance and daily life support.

## Features

- **Two languages**: English and Japanese, with locale-based routing via `next-intl`
- **Separate journeys** for companies looking to hire and for job seekers
- **Contact form** backed by a Next.js route handler, delivering inquiries over SMTP with Nodemailer
- **SEO**: per-page metadata, `sitemap.xml` and `robots.txt`
- **Responsive UI** built with Tailwind CSS and shadcn components

## Pages

| Route | Content |
|---|---|
| `/` | Home and services overview |
| `/companies` | Hiring and support for employers |
| `/job-seekers` | Working and settling in Japan |
| `/company` | Company profile |
| `/philosophy` | Vision, mission and philosophy |
| `/contact` | Inquiry form |
| `/privacy` | Privacy policy |

## Tech stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4, shadcn, Base UI, Lucide icons
- next-intl for internationalization
- Nodemailer for email

## Getting started

```bash
git clone https://github.com/madhavbanjade/The-Nova-International.git
cd The-Nova-International/nova
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

Create `nova/.env.local`. The mail variables are required for the contact form.

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
MAIL_FROM=
MAIL_TO=
```

## Project structure

```
nova/
├── messages/          # English and Japanese copy
├── public/            # Images and icons
├── scripts/           # Translation and mail test scripts
└── src/
    ├── app/           # Localized pages and API route
    ├── components/    # Layout, sections and UI components
    ├── i18n/          # Routing and locale config
    ├── lib/           # SEO, mail and site config
    └── types/
```

## Author

Developed by [Madhav Banjade](https://madhavbanjade.com.np)
