import { ROLES_PART_1 } from './rolesPart1';
import { ROLES_PART_2 } from './rolesPart2';
import { DETAILED_CAREER_PATHWAYS, GLOBAL_MARKET_PERSPECTIVES } from './pathways';
import { PROFESSIONAL_SKILL_MODULES } from './professionalSkills';
import { INTERVIEW_QUESTIONS } from './interviews';
import { AR_CALLING_SCENARIOS } from './arCalling';
import {
  INTERVIEW_PREPARATION_CHECKLIST,
  RESUME_GUIDE_TEMPLATES,
  RESUME_TIER_GUIDANCE,
} from './resumes';
import { MASTER_DOMAINS } from '../taxonomy';
import { LEARNING_ENGINE_LESSONS } from '../lessons';
import { GLOSSARY_RECORDS } from '../glossary';
import { TRAINING_SIMULATIONS } from '../trainingLab';
import { INITIAL_ASSESSMENTS } from '../assessments';
import type {
  DetailedCareerPathway,
  DetailedCareerRole,
  InterviewQuestion,
} from '../../types/career';

export const DETAILED_CAREER_ROLES: DetailedCareerRole[] = [
  ...ROLES_PART_1,
  ...ROLES_PART_2,
];

export {
  DETAILED_CAREER_PATHWAYS,
  GLOBAL_MARKET_PERSPECTIVES,
  PROFESSIONAL_SKILL_MODULES,
  INTERVIEW_QUESTIONS,
  AR_CALLING_SCENARIOS,
  RESUME_GUIDE_TEMPLATES,
  RESUME_TIER_GUIDANCE,
  INTERVIEW_PREPARATION_CHECKLIST,
};

export function getDetailedRoleBySlug(
  slug: string,
  allRoles: DetailedCareerRole[] = DETAILED_CAREER_ROLES
): DetailedCareerRole | undefined {
  return allRoles.find((r) => r.slug === slug);
}

export function getDetailedRoleById(
  id: string,
  allRoles: DetailedCareerRole[] = DETAILED_CAREER_ROLES
): DetailedCareerRole | undefined {
  return allRoles.find((r) => r.id === id);
}

export function getPathwayById(
  id: string,
  pathways: DetailedCareerPathway[] = DETAILED_CAREER_PATHWAYS
): DetailedCareerPathway | undefined {
  return pathways.find((p) => p.id === id);
}

export interface CareerValidationReport {
  valid: boolean;
  roleCount: number;
  pathwayCount: number;
  skillModuleCount: number;
  interviewQuestionCount: number;
  arScenarioCount: number;
  resumeTemplateCount: number;
  errors: string[];
}

export function validateCareerCenter(
  roles: DetailedCareerRole[] = DETAILED_CAREER_ROLES,
  questions: InterviewQuestion[] = INTERVIEW_QUESTIONS
): CareerValidationReport {
  const errors: string[] = [];
  const domainIds = new Set(MASTER_DOMAINS.map((d) => d.id));
  const lessonIds = new Set(LEARNING_ENGINE_LESSONS.map((l) => l.lessonId));
  const glossaryIds = new Set(GLOSSARY_RECORDS.map((g) => g.id));
  const simIds = new Set(TRAINING_SIMULATIONS.map((s) => s.id));
  const asmtIds = new Set(INITIAL_ASSESSMENTS.map((a) => a.id));
  const skillIds = new Set(PROFESSIONAL_SKILL_MODULES.map((m) => m.id));
  const pwIds = new Set(DETAILED_CAREER_PATHWAYS.map((p) => p.id));

  const seenRoleIds = new Set<string>();
  const seenRoleSlugs = new Set<string>();

  for (const role of roles) {
    if (seenRoleIds.has(role.id)) errors.push(`Duplicate role id: ${role.id}`);
    seenRoleIds.add(role.id);
    if (seenRoleSlugs.has(role.slug)) errors.push(`Duplicate role slug: ${role.slug}`);
    seenRoleSlugs.add(role.slug);

    role.relatedDomainIds.forEach((id) => {
      if (!domainIds.has(id)) errors.push(`Role ${role.id} unknown domainId: ${id}`);
    });
    role.relatedPathwayIds.forEach((id) => {
      if (!pwIds.has(id)) errors.push(`Role ${role.id} unknown pathwayId: ${id}`);
    });
    role.relatedLessonIds.forEach((id) => {
      if (!lessonIds.has(id)) errors.push(`Role ${role.id} unknown lessonId: ${id}`);
    });
    role.relatedGlossaryIds.forEach((id) => {
      if (!glossaryIds.has(id)) errors.push(`Role ${role.id} unknown glossaryId: ${id}`);
    });
    role.relatedSimulationIds.forEach((id) => {
      if (!simIds.has(id)) errors.push(`Role ${role.id} unknown simId: ${id}`);
    });
    role.relatedAssessmentIds.forEach((id) => {
      if (!asmtIds.has(id)) errors.push(`Role ${role.id} unknown assessmentId: ${id}`);
    });
    role.recommendedSkillModuleIds.forEach((id) => {
      if (!skillIds.has(id)) errors.push(`Role ${role.id} unknown skillModuleId: ${id}`);
    });
  }

  for (const pw of DETAILED_CAREER_PATHWAYS) {
    for (const st of pw.stages) {
      if (st.roleId && !seenRoleIds.has(st.roleId)) {
        errors.push(`Pathway ${pw.id} stage ${st.stageNumber} unknown roleId: ${st.roleId}`);
      }
      st.recommendedLessonIds.forEach((id) => {
        if (!lessonIds.has(id)) errors.push(`Pathway ${pw.id} unknown lessonId: ${id}`);
      });
      st.recommendedSimulationIds.forEach((id) => {
        if (!simIds.has(id)) errors.push(`Pathway ${pw.id} unknown simId: ${id}`);
      });
      st.recommendedAssessmentIds.forEach((id) => {
        if (!asmtIds.has(id)) errors.push(`Pathway ${pw.id} unknown assessmentId: ${id}`);
      });
      st.recommendedSkillModuleIds.forEach((id) => {
        if (!skillIds.has(id)) errors.push(`Pathway ${pw.id} unknown skillModuleId: ${id}`);
      });
    }
  }

  for (const sm of PROFESSIONAL_SKILL_MODULES) {
    sm.relatedLessonIds.forEach((id) => {
      if (!lessonIds.has(id)) errors.push(`Skill ${sm.id} unknown lessonId: ${id}`);
    });
    sm.relatedGlossaryIds.forEach((id) => {
      if (!glossaryIds.has(id)) errors.push(`Skill ${sm.id} unknown glossaryId: ${id}`);
    });
  }

  const seenQ = new Set<string>();
  for (const q of questions) {
    if (seenQ.has(q.id)) errors.push(`Duplicate interview question id: ${q.id}`);
    seenQ.add(q.id);
    q.roleIds.forEach((id) => {
      if (!seenRoleIds.has(id)) errors.push(`Interview ${q.id} unknown roleId: ${id}`);
    });
    q.relatedLessonIds.forEach((id) => {
      if (!lessonIds.has(id)) errors.push(`Interview ${q.id} unknown lessonId: ${id}`);
    });
    q.relatedGlossaryIds.forEach((id) => {
      if (!glossaryIds.has(id)) errors.push(`Interview ${q.id} unknown glossaryId: ${id}`);
    });
  }

  for (const sc of AR_CALLING_SCENARIOS) {
    sc.relatedLessonIds.forEach((id) => {
      if (!lessonIds.has(id)) errors.push(`AR Scenario ${sc.id} unknown lessonId: ${id}`);
    });
    sc.relatedGlossaryIds.forEach((id) => {
      if (!glossaryIds.has(id)) errors.push(`AR Scenario ${sc.id} unknown glossaryId: ${id}`);
    });
    sc.relatedSimulationIds.forEach((id) => {
      if (!simIds.has(id)) errors.push(`AR Scenario ${sc.id} unknown simId: ${id}`);
    });
  }

  for (const rt of RESUME_GUIDE_TEMPLATES) {
    if (!seenRoleIds.has(rt.targetRoleId)) {
      errors.push(`Resume template ${rt.id} unknown targetRoleId: ${rt.targetRoleId}`);
    }
  }

  return {
    valid: errors.length === 0,
    roleCount: roles.length,
    pathwayCount: DETAILED_CAREER_PATHWAYS.length,
    skillModuleCount: PROFESSIONAL_SKILL_MODULES.length,
    interviewQuestionCount: questions.length,
    arScenarioCount: AR_CALLING_SCENARIOS.length,
    resumeTemplateCount: RESUME_GUIDE_TEMPLATES.length,
    errors,
  };
}
