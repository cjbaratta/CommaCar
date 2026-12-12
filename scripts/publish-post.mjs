import { execFileSync } from 'node:child_process';
import { lstatSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const repo = 'https://github.com/cjbaratta/CommaCar.git';
const sitemap = 'public/sitemap.xml';
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
const remoteHead = () => git('ls-remote', '--exit-code', repo, 'refs/heads/main').split(/\s/)[0];

function publish(post) {
  if (process.argv.length !== 3 || !/^posts\/[a-z0-9]+(?:-[a-z0-9]+)*\.md$/.test(post ?? '')) {
    throw new Error('Use npm run publish:post -- posts/my-article.md');
  }
  if (!lstatSync(post).isFile() || !lstatSync(sitemap).isFile()) {
    throw new Error('The post and sitemap must be regular files.');
  }
  const base = git('rev-parse', 'HEAD');
  if (git('branch', '--show-current') !== 'main' ||
      git('remote', 'get-url', 'origin') !== repo ||
      git('remote', 'get-url', '--push', '--all', 'origin') !== repo ||
      remoteHead() !== base) {
    throw new Error('Start on main synced with cjbaratta/CommaCar on GitHub.');
  }
  if (!git('status', '--porcelain', '--', post)) throw new Error('No post changes to publish.');

  const article = readFileSync(post);
  const parts = article.toString().match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!parts || !/^title:[ \t]*\S/m.test(parts[1]) || !parts[2].trim()) {
    throw new Error('The post needs frontmatter with a title and a nonempty article body.');
  }
  const paths = [post, sitemap];
  function checkStaging() {
    for (const file of paths) {
      if (git('diff', '--cached', '--name-only', '--', file) && git('diff', '--name-only', '--', file)) {
        throw new Error('Review partially staged changes in ' + file + ' before publishing.');
      }
    }
  }
  checkStaging();
  const temp = mkdtempSync(join(tmpdir(), 'pilot-post-'));
  try {
    // Build from the committed tree so other drafts cannot enter the sitemap or release.
    const archive = join(temp, 'base.tar');
    git('archive', '--format=tar', '-o', archive, base);
    execFileSync('tar', ['-xf', archive, '-C', temp]);
    symlinkSync(resolve('node_modules'), join(temp, 'node_modules'), 'dir');
    writeFileSync(join(temp, post), article);
    const original = readFileSync(join(temp, sitemap));
    for (const args of [['test'], ['run', 'lint'], ['run', 'build']]) {
      execFileSync('npm', args, { cwd: temp, stdio: 'inherit' });
    }
    const generated = readFileSync(join(temp, sitemap));
    const local = readFileSync(sitemap);
    if (!local.equals(original) && !local.equals(generated)) {
      throw new Error('The local sitemap has other changes. Reconcile them before publishing.');
    }
    checkStaging();
    if (git('rev-parse', 'HEAD') !== base || git('branch', '--show-current') !== 'main' ||
        !readFileSync(post).equals(article)) {
      throw new Error('The branch or article changed during validation. Review before retrying.');
    }
    if (!local.equals(generated)) writeFileSync(sitemap, generated);
    git('add', '--', ...paths);
    git('diff', '--cached', '--check', '--', ...paths);
    git('commit', '--only', '-m', 'Publish blog post ' + post.slice(6, -3), '--', ...paths);
    const commit = git('rev-parse', 'HEAD');
    console.log('Created local commit ' + commit);
    git('push', 'origin', commit + ':refs/heads/main');
    if (remoteHead() !== commit) throw new Error('Could not verify the commit on GitHub.');
    console.log('GitHub main verified. Check Netlify and the live post, then submit IndexNow per README.md.');
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}

try {
  publish(process.argv[2]);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
