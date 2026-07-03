/**
 * @store/generator.ts
 * Zustand store for the StackForge generator wizard.
 * Stores all transient UI state: step, selections, validation, output.
 * Business logic lives in lib/engine/ — this store only coordinates state.
 */

import { create } from "zustand";
import type {
  StackSelection,
  GeneratedOutput,
  CompatibilityResult,
  ProjectCategory,
  Framework,
  Language,
  PackageManager,
  Styling,
  UILibrary,
  Database,
  ORM,
  AuthProvider,
  DeploymentTarget,
  DevTool,
  WizardStep,
  Template,
} from "@stackforge/core";
import { WIZARD_STEPS } from "@stackforge/core";

interface GeneratorState {
  // ── Current wizard step ────────────────────────────────────────────
  currentStep: WizardStep;
  stepIndex: number;

  // ── Partial selections accumulated across steps ────────────────────
  category: ProjectCategory | null;
  framework: Framework | null;
  language: Language | null;
  packageManager: PackageManager | null;
  styling: Styling | null;
  uiLibrary: UILibrary | null;
  database: Database | null;
  orm: ORM | null;
  auth: AuthProvider | null;
  deployment: DeploymentTarget | null;
  devTools: DevTool[];

  // ── Project name ──────────────────────────────────────────────────
  projectName: string;

  // ── Compatibility and output ───────────────────────────────────────
  compatibilityResults: CompatibilityResult[];
  output: GeneratedOutput | null;
  isGenerating: boolean;
  isValid: boolean;

  // ── Actions ────────────────────────────────────────────────────────
  setCategory: (v: ProjectCategory) => void;
  setFramework: (v: Framework) => void;
  setLanguage: (v: Language) => void;
  setPackageManager: (v: PackageManager) => void;
  setStyling: (v: Styling) => void;
  setUILibrary: (v: UILibrary) => void;
  setDatabase: (v: Database) => void;
  setORM: (v: ORM) => void;
  setAuth: (v: AuthProvider) => void;
  setDeployment: (v: DeploymentTarget) => void;
  toggleDevTool: (v: DevTool) => void;
  setProjectName: (v: string) => void;
  setCompatibilityResults: (results: CompatibilityResult[]) => void;
  setOutput: (output: GeneratedOutput) => void;
  setIsGenerating: (v: boolean) => void;

  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: WizardStep) => void;
  reset: () => void;

  /** Applies a full template's stack as the current selection and jumps to the output step */
  loadTemplate: (template: Template) => void;

  /** Returns a partial StackSelection from current state — fields may be null */
  getPartialSelection: () => Partial<StackSelection> & { category?: ProjectCategory };
}

const initialState = {
  currentStep: "category" as WizardStep,
  stepIndex: 0,
  category: null,
  framework: null,
  language: null,
  packageManager: null,
  styling: null,
  uiLibrary: null,
  database: null,
  orm: null,
  auth: null,
  deployment: null,
  devTools: [] as DevTool[],
  projectName: "my-app",
  compatibilityResults: [],
  output: null,
  isGenerating: false,
  isValid: true,
};

export const useGeneratorStore = create<GeneratorState>((set, get) => ({
  ...initialState,

  setCategory: (v) => set({ category: v }),
  setFramework: (v) => set({ framework: v }),
  setLanguage: (v) => set({ language: v }),
  setPackageManager: (v) => set({ packageManager: v }),
  setStyling: (v) => set({ styling: v }),
  setUILibrary: (v) => set({ uiLibrary: v }),
  setDatabase: (v) => set({ database: v }),
  setORM: (v) => set({ orm: v }),
  setAuth: (v) => set({ auth: v }),
  setDeployment: (v) => set({ deployment: v }),
  setProjectName: (v) => set({ projectName: v }),
  setCompatibilityResults: (results) =>
    set({
      compatibilityResults: results,
      isValid: !results.some((r) => r.status === "incompatible"),
    }),
  setOutput: (output) => set({ output }),
  setIsGenerating: (v) => set({ isGenerating: v }),

  toggleDevTool: (v) =>
    set((state) => ({
      devTools: state.devTools.includes(v)
        ? state.devTools.filter((t) => t !== v)
        : [...state.devTools, v],
    })),

  nextStep: () =>
    set((state) => {
      const next = Math.min(state.stepIndex + 1, WIZARD_STEPS.length - 1);
      return { stepIndex: next, currentStep: WIZARD_STEPS[next] };
    }),

  prevStep: () =>
    set((state) => {
      const prev = Math.max(state.stepIndex - 1, 0);
      return { stepIndex: prev, currentStep: WIZARD_STEPS[prev] };
    }),

  goToStep: (step) =>
    set({ currentStep: step, stepIndex: WIZARD_STEPS.indexOf(step) }),

  reset: () => set(initialState),

  loadTemplate: (template) => {
    const outputStep = WIZARD_STEPS[WIZARD_STEPS.length - 1];
    set({
      category: template.categories[0] ?? null,
      framework: template.stack.framework,
      language: template.stack.language,
      packageManager: template.stack.packageManager,
      styling: template.stack.styling,
      uiLibrary: template.stack.uiLibrary,
      database: template.stack.database,
      orm: template.stack.orm,
      auth: template.stack.auth,
      deployment: template.stack.deployment,
      devTools: template.stack.devTools ?? [],
      projectName: template.id,
      output: null,
      currentStep: outputStep,
      stepIndex: WIZARD_STEPS.length - 1,
    });
  },

  getPartialSelection: () => {
    const s = get();
    const partial: Partial<StackSelection> & { category?: ProjectCategory } = {};
    if (s.category) partial.category = s.category;
    if (s.framework) partial.framework = s.framework;
    if (s.language) partial.language = s.language;
    if (s.packageManager) partial.packageManager = s.packageManager;
    if (s.styling) partial.styling = s.styling;
    if (s.uiLibrary) partial.uiLibrary = s.uiLibrary;
    if (s.database) partial.database = s.database;
    if (s.orm) partial.orm = s.orm;
    if (s.auth) partial.auth = s.auth;
    if (s.deployment) partial.deployment = s.deployment;
    if (s.devTools.length > 0) partial.devTools = s.devTools;
    return partial;
  },
}));
