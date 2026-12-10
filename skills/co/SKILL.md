---
name: co
description: Close out the current session before closing tabs by committing, merging, and pushing all in-scope work so nothing is orphaned or forgotten. Run only when the user invokes /co or asks to close out the session.
---

# Close Out

Make sure all work produced during this session is durably saved and integrated so the user can close the tab with no orphaned branches, worktrees, or local-only edits. Perform every safe capitalization step directly, and flag any blocker clearly. Ignore unrelated work.

## Step 1: Identify Session Scope

List only the repositories, branches, worktrees, subagents, stashes, and files touched during this session. Ignore unrelated dirty files, other repositories, and pre-existing branches or stashes. Do not mention unrelated work in the final report.

## Step 2: Run The Close-Out Checklist

Work through each item in order for every in-scope repository and deliverable:

1. **Subagents and background work:** Confirm that no session subagent, swarm worker, or background task is still running with uncollected changes. Integrate finished branch or shared-workspace edits before you continue, or flag anything still active.
2. **Stage and commit in-scope changes:** Inspect `git status` and `git diff`. Stage only files changed or created for this session. Exclude secrets, `.env` files, credentials, temporary build outputs, and unrelated dirty files. Commit with a concise message describing the completed work.
3. **Integrate feature branches and worktrees:** If the session created or worked on a non-default branch or worktree and the work is complete:
   - Check whether the branch can be merged cleanly into the default branch (`main` or `master`) without bypassing an active pull-request workflow or branch rule.
   - When safe and conflict-free, merge into the default branch, push the updated default branch, and remove the merged local feature branch and temporary session worktree.
   - If a pull request is open, review is required on the default branch, or a merge conflict occurs, push the feature branch and flag the blocker with its exact status.
4. **Push to remote:** Push every committed in-scope branch to its remote so the work is stored off-machine. If no remote is configured, or if a push is rejected (authentication, non-fast-forward, or protected branch), stop and flag it.
5. **Check non-Git durability:** Verify that any in-scope artifact outside Git (such as a shared-drive deliverable, scratch file meant to be kept, ticket update, or session stash) is saved in its durable destination, or flag what remains local.

## Safety Rules

- Never force-push, rewrite pushed history, discard uncommitted changes, or delete an unmerged branch without explicit approval from the user.
- Never bypass failing pre-commit or pre-push hooks. Fix a trivial in-scope hook failure and re-run; otherwise stop and flag the failure.
- Never bundle unrelated pre-existing edits into a session commit.

## Step 3: Report Verdict

Keep the close-out report short and restricted to session scope:

1. State the verdict first: **Safe to close** or **Blocked**.
2. List the completed actions (repository, branch, commit hash, merge and push status).
3. List any blockers or open decisions that must be resolved before closing the tab.
