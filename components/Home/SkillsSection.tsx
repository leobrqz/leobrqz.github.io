import { skills, type SkillItem } from '@/data/skills';
import { t, type Lang } from '@/lib/i18n';
import { SkillIcon } from './SkillIcon';
import skillStyles from './SkillsSection.module.css';

const CATEGORIES = [
  'languages',
  'frontend',
  'backend',
  'ai_automations',
  'data',
  'cloud_devops',
] as const;

export function SkillsSection({ lang }: { lang: Lang }) {
  return (
    <section className={skillStyles.section} id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title">{t(lang, 'sections.skills')}</h2>

      <div className={skillStyles.skillsGrid}>
        {CATEGORIES.map((category) => (
          <div className={skillStyles.skillGroup} key={category}>
            <h3 className={skillStyles.skillGroupTitle}>{t(lang, `skills.${category}`)}</h3>
            <div className={skillStyles.skillNames}>
              {(skills[category] as SkillItem[]).map((skill) => (
                <span className={skillStyles.skill} key={skill.name}>
                  <SkillIcon skill={skill} />
                  <span>{skill.name}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
