import { Composite, Prompt, PromptBuilder } from '@sektek/generator';

import { GitClient, defaultGitClient } from '../../lib/git/client.js';
import { BaseConfig } from '../../lib/types/base-config.js';
import { BaseFeatures } from '../../lib/types/base-features.js';
import { BaseGenerator } from '../../lib/base-generator.js';
import { BaseOptions } from '../../lib/types/base-options.js';
import { GitConfigGenerator } from '../gitconfig/index.js';
import { GithubGenerator } from '../github/index.js';

const DEFAULT_FEATURES: Partial<BaseFeatures> = {
  unique: true,
};

export type GitGeneratorOptions = BaseOptions & {
  /**
   * Test-only dependency-injection escape hatch for supplying a fake
   * `GitClient`. Never exposed via `tools/gen`'s schema.
   */
  gitClient?: GitClient;
};

// gitconfig is composed here, not by app/workspace, so a run with
// gitInit: false writes no .gitignore/.gitattributes either.
const COMPOSITES = [
  { name: 'gitconfig', generatorClass: GitConfigGenerator },
  { name: 'github', generatorClass: GithubGenerator },
] satisfies Composite[];

export class GitGenerator extends BaseGenerator<
  BaseConfig,
  GitGeneratorOptions,
  BaseFeatures
> {
  static composites(): Composite[] {
    return COMPOSITES;
  }

  static prompts(): Prompt[] {
    const gitInitPrompt = new PromptBuilder().create({
      name: 'gitInit',
      type: 'boolean',
      label: 'Initialize a git repository?',
      provider: () => true,
    });

    return [
      gitInitPrompt,
      ...COMPOSITES.flatMap(({ generatorClass }) =>
        generatorClass.prompts().map(prompt =>
          new PromptBuilder().from(prompt).create({
            includePrompt: context => context.answers.gitInit !== false,
          }),
        ),
      ),
    ];
  }

  // Decided once in taskInitializing, before Yeoman's writing phase adds
  // any files — by taskEnd the destination is never empty regardless of
  // what was there when this run started, so "was it empty" can only be
  // answered this early. See taskInitializing for why this matters.
  #shouldInitAndCommit = false;

  constructor(
    args: string[],
    options: GitGeneratorOptions,
    features: BaseFeatures = {} as BaseFeatures,
  ) {
    super(args, options, {
      ...DEFAULT_FEATURES,
      ...features,
    });
  }

  async taskInitializing() {
    const { options } = this;
    if (options.gitInit === false) return;

    for (const { name } of GitGenerator.composites()) {
      await this.composeWith(name, options, true);
    }

    const client = options.gitClient ?? defaultGitClient();
    const cwd = this.destinationRoot();

    // Only safe to auto-commit *everything* (commitAll's `git add -A`)
    // when we're the ones creating the repo AND the destination started
    // empty — otherwise pre-existing, unrelated files (pending work,
    // secrets, whatever else happened to be sitting there) would get
    // swept into the "Initial commit" without anyone asking for that.
    const alreadyInitialized = await client.isRepoInitialized(cwd);
    this.#shouldInitAndCommit =
      !alreadyInitialized && (await client.isDestinationEmpty(cwd));
  }

  async taskEnd() {
    if (!this.#shouldInitAndCommit) return;

    const { options } = this;
    const client = options.gitClient ?? defaultGitClient();
    const cwd = this.destinationRoot();
    await client.initRepo(cwd);
    await client.commitAll(cwd, 'Initial commit');
  }
}

export default GitGenerator;
