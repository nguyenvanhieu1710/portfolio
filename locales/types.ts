// Common translations that are used across the application
export type CommonTranslations = {
  logo: string;
  about: string;
  skills: string;
  projects: string;
  achievements: string;
  contact: string;
  resume: string;
  navigation: string;
  skip_to_content: string;
  footer_tagline: string;
  footer_rights: string;
  built_with: string;
};

// Contact page translations
export type ContactTranslations = {
  title: string;
  subtitle: string;
  form_name: string;
  form_email: string;
  form_message: string;
  form_submit: string;
  form_sending: string;
  form_success: string;
  form_error: string;
  socialMedia: string;
  info_title: string;
  info_description: string;
  email_label: string;
  location_label: string;
  location_value: string;
  response_label: string;
  response_value: string;
  copy_email: string;
  copied: string;
  direct_title: string;
};

// Experience item type
export type ExperienceItem = Readonly<{
  year: string;
  title: string;
  place: string;
  type: "work" | "education";
  current?: boolean;
  description: string;
}>;

// About page translations
export type AboutTranslations = {
  title: string;
  intro: string;
  description: string;
  highlight1: string;
  highlight2: string;
  highlight3: string;
  description2: string;
  what_i_do_title: string;
  what_i_do_description: string;
  what_1_title: string;
  what_1_desc: string;
  what_2_title: string;
  what_2_desc: string;
  what_3_title: string;
  what_3_desc: string;
  skills_title: string;
  skills_description: string;
  experience_title: string;
  experience_present: string;
  experience_current: string;
  experienceItems: readonly ExperienceItem[];
  info_title: string;
  info_role: string;
  info_phone: string;
  info_dob: string;
  info_email: string;
  info_website: string;
  info_location: string;
  education_title: string;
  education_school: string;
  education_period: string;
  education_major: string;
  education_gpa: string;
};

// Hero section translations
export type HeroTranslations = {
  greeting: string;
  name: string;
  title: string;
  description: string;
  badge: string;
  value: string;
  cta_work: string;
  cta_cv: string;
  cta_contact: string;
  cta: string;
  location: string;
};

// Skills section translations
export type SkillsTranslations = {
  title: string;
  description: string;
  technologies_title: string;
  technologies_description: string;
  soft_skills_title: string;
  soft_skills_description: string;
  familiar_title: string;
  familiar_description: string;
  principle_1_title: string;
  principle_1_desc: string;
  principle_2_title: string;
  principle_2_desc: string;
  principle_3_title: string;
  principle_3_desc: string;
  principle_4_title: string;
  principle_4_desc: string;
  categories: {
    frontend: string;
    backend: string;
    database: string;
    tools: string;
  };
};

// Projects section translations
export type ProjectsTranslations = {
  title: string;
  work_title: string;
  work_description: string;
  personal_title: string;
  personal_description: string;
  view_project: string;
  private_note: string;
  case_study: string;
  hide_case_study: string;
  problem: string;
  approach: string;
  result: string;
  view_all: string;
  featured_title: string;
  featured_description: string;
};

// Achievements section translations
export type AchievementsTranslations = {
  title: string;
  subtitle: string;
  categories_all: string;
  categories_honor: string;
  categories_award: string;
  categories_certificate: string;
  categories_personal: string;
  categories_career: string;
};

// Home page translations
export type HomeTranslations = {
  featured_title: string;
  featured_description: string;
  view_all: string;
  experience_title: string;
  experience_description: string;
  experience_link: string;
  stack_title: string;
  stack_description: string;
  stack_link: string;
  cta_title: string;
  cta_description: string;
  cta_contact: string;
  cta_email: string;
};

// Main translation type that combines all namespaces
export interface TranslationKey {
  common: CommonTranslations;
  contact: ContactTranslations;
  about: AboutTranslations;
  hero: HeroTranslations;
  skills: SkillsTranslations;
  projects: ProjectsTranslations;
  achievements: AchievementsTranslations;
  home: HomeTranslations;
  [key: string]: unknown;
}

export type Lang = "en" | "vi";

export type Translations = {
  [key in Lang]: TranslationKey;
};
