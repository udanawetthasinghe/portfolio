import { z } from 'astro/zod';
import interestsJson from '../content/site/interests.json';
import profileJson from '../content/site/profile.json';
import researchJson from '../content/site/research.json';
import skillsJson from '../content/site/skills.json';

export const profile = z
  .strictObject({
    name: z.string(),
    publishesAs: z.string(),
    headline: z.string(),
    location: z.string(),
    email: z.email(),
    phone: z.string(),
    openTo: z.string(),
    shortBio: z.string(),
    longBio: z.array(z.string()),
    links: z.strictObject({
      linkedin: z.url(),
      github: z.url(),
      researchgate: z.url(),
      orcid: z.url(),
      ccna: z.url(),
      facebook: z.url(),
    }),
  })
  .parse(profileJson);

export const skills = z
  .array(
    z.strictObject({
      title: z.string(),
      text: z.string(),
      focus: z.array(z.enum(['software', 'infrastructure'])).default([]),
    }),
  )
  .parse(skillsJson);

export const interests = z
  .array(
    z.strictObject({
      title: z.string(),
      text: z.string().optional(),
      link: z.strictObject({ label: z.string(), url: z.string() }).optional(),
    }),
  )
  .parse(interestsJson);

export const research = z
  .strictObject({ interests: z.string(), activities: z.array(z.string()) })
  .parse(researchJson);

export const phoneHref = `tel:${profile.phone.replace(/\s/g, '')}`;

export const nav = [
  ['About', '/about/'],
  ['Experience', '/experience/'],
  ['Education', '/education/'],
  ['Projects', '/projects/'],
  ['Publications', '/publications/'],
  ['Volunteering', '/volunteering/'],
  ['Hiking', '/hiking/'],
  ['Gallery', '/gallery/'],
  ['Contact', '/contact/'],
] as const;
