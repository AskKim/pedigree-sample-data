/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Pedigree Sample Data & Test Fixtures Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pedigree-sample-data`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pedigree-sample-data',
  version: '0.1.0-alpha.1',
  moduleId: 'sample-data',
  kind: 'panel',
  title: 'Pedigree Sample Data & Test Fixtures Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
    '@app/ModuleHider',
    '@engine/codecs/textFormats',
    '@engine/primitives/crypto',
  ]),
  sourceFileCount: 19,
  sourceFiles: Object.freeze([
    'src/domain/sampleData.ts',
    'src/domain/sampleData/buildFullPredefinedSampleSnapshot.ts',
    'src/domain/sampleData/buildSampleDataForSpecies.ts',
    'src/domain/sampleData/filterSampleBundleForReload.ts',
    'src/domain/sampleData/sampleAncestors.ts',
    'src/domain/sampleData/samplePhoto.ts',
    'src/domain/sampleData/seedSpecs.ts',
    'src/domain/sampleDataNudges.ts',
    'src/domain/sampleDataPurge.ts',
    'src/domain/calendarImportSample.ts',
    'src/domain/importers/conflictResolver/sampleParentImport.ts',
    'src/domain/models/helpers/sampleData.ts',
    'src/components/SampleDataModuleNote.tsx',
    'src/components/SampleDataNotice.tsx',
    'src/components/SampleDataNudges.tsx',
    'src/components/SampleParentWarning.tsx',
    'src/components/speciesDashboard/SampleHerdTourCard.tsx',
    'src/hooks/workspaceStore/speciesSampleActionUnits.ts',
    'src/storage/sampleSeedSnapshot.ts',
  ]),
});
