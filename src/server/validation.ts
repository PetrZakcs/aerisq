import { z } from 'zod';

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const auditSchema = z.object({
  name: z.string().trim().min(1, 'Jméno je povinné').max(120),
  email: z.string().trim().regex(EMAIL_REGEX, 'Neplatný formát e-mailu').max(200),
  company: z.string().trim().max(300).optional().default(''),
  phone: z.string().trim().max(100).optional().default(''),
  website: z.string().trim().max(300).optional().default(''),
  problem: z.string().trim().max(4000).optional().default(''),
  focus: z.string().trim().max(100).optional().default(''),
  budget: z.string().trim().max(100).optional().default(''),
  lang: z.enum(['cs', 'en']).optional().default('cs'),
  qualification: z.record(z.string().max(100), z.string().max(200)).optional().nullable(),
  roiEmployees: z.coerce.number().int().min(0).max(100000).optional().nullable(),
  roiHoursPerWeek: z.coerce.number().int().min(0).max(168).optional().nullable(),
  roiSavedHoursMonthly: z.coerce.number().int().min(0).max(1000000).optional().nullable(),
  roiSavedYearly: z.coerce.number().int().min(0).max(1000000000).optional().nullable(),
  roiCurrency: z.enum(['CZK', 'EUR', 'GBP']).optional().default('CZK'),
  // Honeypot field
  website_hp: z.string().optional(),
});

export type AuditInput = z.infer<typeof auditSchema>;

export const demoLeadSchema = z
  .object({
    name: z.string().trim().max(120).optional().default(''),
    email: z
      .string()
      .trim()
      .max(200)
      .optional()
      .nullable()
      .transform((val) => (val && EMAIL_REGEX.test(val) ? val : null)),
    company: z.string().trim().max(300).optional().default(''),
    phone: z.string().trim().max(100).optional().default(''),
    sector: z.string().trim().max(60).optional().default('general'),
    scenario: z.string().trim().max(60).optional().default('sector_audit'),
    ecomPlatform: z.string().trim().max(60).optional().default(''),
    platform: z.string().trim().max(60).optional().default(''),
    roiContext: z.string().trim().max(300).optional().nullable(),
    details: z.string().trim().max(1000).optional().nullable(),
    utmSource: z.string().trim().max(200).optional().default(''),
    utmMedium: z.string().trim().max(200).optional().default(''),
    utmCampaign: z.string().trim().max(200).optional().default(''),
    lang: z.enum(['cs', 'en']).optional().default('cs'),
    abTestName: z.string().max(100).optional(),
    abVariant: z.string().max(20).optional(),
    // Honeypot field
    demoHp: z.string().optional(),
  })
  .refine(
    (data) => {
      // Must have either company or name with valid email
      return (
        data.company.length > 0 ||
        (data.name.length > 0 && data.email !== null) ||
        data.email !== null
      );
    },
    {
      message: 'Uveďte prosím firmu nebo kontaktní jméno s platným e-mailem.',
      path: ['email'],
    }
  );

export type DemoLeadInput = z.infer<typeof demoLeadSchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().regex(EMAIL_REGEX, 'Neplatný formát e-mailu').max(200),
  lang: z.enum(['cs', 'en']).optional().default('cs'),
  // Honeypot field
  website_hp: z.string().optional(),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;


// admin.html renders cvLink and linkedin straight into <a href> for staff, so only http(s) URLs are
// accepted — a `javascript:` URI would otherwise run in a staff session (see SETUP.md, 17 Sep 2026).
const HTTP_URL_REGEX = /^https?:\/\/\S+$/i;

export const applicationSchema = z.object({
  name: z.string().trim().min(1, 'Jméno je povinné').max(200),
  email: z.string().trim().regex(EMAIL_REGEX, 'Neplatný formát e-mailu').max(200),
  cvLink: z.string().trim().max(2000).regex(HTTP_URL_REGEX, 'Odkaz musí začínat http(s)://'),
  linkedin: z
    .string()
    .trim()
    .max(500)
    .optional()
    .default('')
    .refine((v) => !v || HTTP_URL_REGEX.test(v), 'Odkaz musí začínat http(s)://'),
  roleInterest: z.string().trim().max(200).optional().default(''),
  compExpectation: z.string().trim().max(200).optional().default(''),
  whyUs: z.string().trim().max(4000).optional().default(''),
  message: z.string().trim().max(4000).optional().default(''),
  lang: z.enum(['cs', 'en']).optional().default('cs'),
  roleId: z.string().trim().max(64).optional().default(''),
  answers: z
    .array(
      z.object({
        q: z.string().trim().max(600),
        a: z.string().trim().max(4000),
        kind: z.enum(['text', 'choice']),
        ko: z.boolean().optional(),
        pasted: z.number().int().min(0).max(1000).optional(),
      })
    )
    .max(20)
    .optional()
    .default([]),
  testMeta: z
    .object({
      seconds: z.number().int().min(0).max(86400),
      pastes: z.number().int().min(0).max(10000),
      noAi: z.boolean(),
      koCount: z.number().int().min(0).max(20),
      quizKey: z.string().max(40),
    })
    .optional(),
  website_hp: z.string().optional(),
});

export type ApplicationInput = z.infer<typeof applicationSchema>;
