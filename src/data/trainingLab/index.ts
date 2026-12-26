import { LAB_CATEGORIES } from './categories';
import { SIMULATIONS_PART_1 } from './simulationsPart1';
import { SIMULATIONS_PART_2 } from './simulationsPart2';
import { SIMULATIONS_BATCH_2 } from './simulationsBatch2';
import { SIMULATIONS_BATCH_3 } from './simulationsBatch3';
import { SIMULATIONS_BATCH_4 } from './simulationsBatch4';
import { SIMULATIONS_BATCH_5 } from './simulationsBatch5';
import { SIMULATIONS_BATCH_6 } from './simulationsBatch6';
import { SIMULATIONS_BATCH_7 } from './simulationsBatch7';
import { SIMULATIONS_BATCH_8 } from './simulationsBatch8';
import { SIMULATIONS_BATCH_9 } from './simulationsBatch9';
import { SIMULATIONS_BATCH_10 } from './simulationsBatch10';
import { SIMULATIONS_BATCH_11 } from './simulationsBatch11';
import { SIMULATIONS_BATCH_12_CLAIMS } from './simulationsBatch12Claims';
import { LEARNING_ENGINE_LESSONS } from '../lessons';
import { GLOSSARY_RECORDS } from '../glossary';
import type { LabCategoryDefinition, SimulationScenario } from '../../types/trainingLab';

export { LAB_CATEGORIES };

export const TRAINING_SIMULATIONS: SimulationScenario[] = [
  ...SIMULATIONS_PART_1,
  ...SIMULATIONS_PART_2,
  ...SIMULATIONS_BATCH_2,
  ...SIMULATIONS_BATCH_3,
  ...SIMULATIONS_BATCH_4,
  ...SIMULATIONS_BATCH_5,
  ...SIMULATIONS_BATCH_6,
  ...SIMULATIONS_BATCH_7,
  ...SIMULATIONS_BATCH_8,
  ...SIMULATIONS_BATCH_9,
  ...SIMULATIONS_BATCH_10,
  ...SIMULATIONS_BATCH_11,
  ...SIMULATIONS_BATCH_12_CLAIMS,
];

export function getSimulationBySlug(slug: string): SimulationScenario | undefined {
  return TRAINING_SIMULATIONS.find((s) => s.slug === slug);
}

export function getSimulationById(id: string): SimulationScenario | undefined {
  return TRAINING_SIMULATIONS.find((s) => s.id === id);
}

export function getCategoryById(id: string): LabCategoryDefinition | undefined {
  return LAB_CATEGORIES.find((c) => c.id === id);
}

export function validateTrainingLab(): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  const catIds = new Set(LAB_CATEGORIES.map((c) => c.id));
  const lessonIds = new Set(LEARNING_ENGINE_LESSONS.map((l) => l.lessonId));
  const glossaryIds = new Set(GLOSSARY_RECORDS.map((g) => g.id));
  const seenSimIds = new Set<string>();
  const seenSlugs = new Set<string>();

  if (LAB_CATEGORIES.length !== 21) {
    errors.push(`Expected 21 categories, found ${LAB_CATEGORIES.length}`);
  }

  for (const sim of TRAINING_SIMULATIONS) {
    if (seenSimIds.has(sim.id)) errors.push(`Duplicate simulation id: ${sim.id}`);
    seenSimIds.add(sim.id);

    if (seenSlugs.has(sim.slug)) errors.push(`Duplicate simulation slug: ${sim.slug}`);
    seenSlugs.add(sim.slug);

    if (!catIds.has(sim.categoryId)) {
      errors.push(`Simulation ${sim.id} references unknown categoryId: ${sim.categoryId}`);
    }

    if (sim.steps.length === 0) {
      errors.push(`Simulation ${sim.id} has no steps`);
    }

    const stepIds = new Set<string>();
    for (const step of sim.steps) {
      if (stepIds.has(step.id)) errors.push(`Duplicate step id ${step.id} in ${sim.id}`);
      stepIds.add(step.id);
    }

    for (const lid of sim.linkedLessonIds) {
      if (!lessonIds.has(lid)) {
        errors.push(`Simulation ${sim.id} references unknown lessonId: ${lid}`);
      }
    }

    for (const gid of sim.linkedGlossaryIds) {
      if (!glossaryIds.has(gid)) {
        errors.push(`Simulation ${sim.id} references unknown glossaryId: ${gid}`);
      }
    }
  }

  return { valid: errors.length === 0, errors };
}
