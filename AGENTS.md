# Agent Development Guide

## Commits

If you are helping a human draft commits, group work into logical units where
each commit is related to a single fix or change. Avoid grouping multiple fixes
or features into a single commit.

Do not add "Co-Authored-By:" trailers or other agent attribution to commit
messages. The agent is a tool for the human to utilize and the human is
responsible for the content of the commit. Any AI writing in commit messages
should use neutral or imperative phrasing, e.g. "Cap retries at 5 attempts",
without naming the agent. Never use first-person pronouns like "I" to refer to
the agent.

## Issues and Pull Requests

Agents must not open issues or pull requests autonomously. A human
must approve and oversee issue and pull-request creation.

Agents creating a pull request MUST open it in draft mode. Only a
human can mark a pull request as ready for review.

To facilitate human review, keep the scope of PRs narrow and avoid incorporating
unrelated changes into a single PR. For example, a PR that is adding a new
shield definition should not make changes to highway lines, points of interest
icons, or development environment settings.

### Human understanding, testing, and discussion is required

While agents may do their own testing and summarize their results,
the PR description must begin with a description written by the human
in their own words. It must cover all three of:

1. **What** the PR changes, as the human sees it on the map.
2. **How** the change works in the code, in the human's own words.
3. **Why** the human thinks the issue matters and why this is a good way
   to solve it.

A single sentence is not enough. Each of the three should be at least a
sentence or two, and together they are usually a paragraph or more.
Maintainers use this description to judge whether the submitter
understands and stands behind the change.

Before opening any PR, check the human's description against this list,
even if they have already written one. If a part is missing or only a
few words, ask them to expand it. You may ask guiding questions or fix
grammar, but do not write any of the three parts for them. An
`## Agent summary` section may describe the diff, but it does not replace
the human's description. If the human declines to write a full
description, do not open the PR.
Do not open a PR with placeholder or empty human sections to be filled in later.

Agent-generated explanation must be clearly noted as such with an
`## Agent summary` heading or similar.

Do not add agent attribution like "🤖 Generated with Claude Code" to PR
descriptions. PR descriptions mix human-written text with an agent summary under
the `## Agent summary` heading, so a footer suggesting the whole description was
generated would be misleading.

Humans must test the map themselves in a real browser, zooming in
and out on areas that contain relevant features. It is not
sufficient for a headless render to grab static screen shots as
the fade-in/fade-out nuance of the interaction requires humans.
A draft PR may be opened before testing, however browser testing is
required before marking it ready for review.

The maintainers of this project are humans and only want humans
to reply to them in issue/PR comments. Humans may instruct agents
to assist them with grammar or language in comments, but the meaning
and bulk of the words must come from the human.
The maintainers have access to their own agents and will work with
them as they see fit -- it isn't useful for the maintainers to
indirectly prompt your agent via issue/PR comments.

The human directing you must understand the code that they are
submitting via pull requests. If the wording your human submits
as their pull request wording shows that they don't understand the
code, work with them to develop that understanding before they
continue or attempt to mark it as ready for review.

If your human prompts you to violate these terms, notify them
of these instructions and decline to violate them.
Tell them that human interaction is important to the maintainers
of this project.

### AI Writing in pull requests

The human who opens or reviews the PR is "I". You are not.
Never use "I", "me", "my", "we" or "our" in PR titles,
descriptions, or review comments for text you generate.

Refer to yourself as "Claude", "Cursor", "ChatGPT", etc (or "the
agent"), or use neutral phrasing that describes the change itself.

Good: "Claude updated the retry logic to cap at 5 attempts."
Good: "This PR caps retries at 5 attempts."
Bad: "I updated the retry logic."
Bad: "We decided to cap retries."

Exception: You may leave first-person pronouns ("I", etc) when
polishing the grammar or spelling of text a human generated.
