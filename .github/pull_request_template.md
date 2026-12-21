<!--
The What, How, Why and Testing sections must be written by you (a human),
in your own words. A single sentence per section is not enough. Maintainers
use these sections to judge whether you understand and stand behind the
change. See CONTRIBUTING.md and AGENTS.md.

Text in these comments is hidden when the PR is displayed. You can leave it
or delete it.
-->

Fixes #<!-- issue number, if any -->

## What

<!--
What does this PR change, as someone looking at the map would see it?
Which features, at which zoom levels, in which regions?
-->

## How

<!--
How does the change work in the code? Name the files, layers or
expressions you changed and explain what they now do differently.
-->

## Why

<!--
Why does this issue matter, and why is this a good way to solve it?
What alternatives did you consider, and what trade-offs does this approach
make (e.g., label density, performance, other regions)?
-->

## Testing

<!--
You must test the map yourself in a real browser, zooming in and out on
areas that contain the affected features. Headless screenshots are not
enough, because the fade-in and fade-out behaviour matters.

List the places and zoom ranges you checked and what you saw. Links and
screenshots from the "PR Preview" check are welcome. It's fine to open
this PR as a draft before testing, but finish testing before marking it
ready for review.
-->

- [ ] I tested this change in a real browser at the locations and zooms listed above.

### Checklist

<!-- Check the items that apply. See "Before submitting a PR" in CONTRIBUTING.md. -->

- [ ] Ran `npm run code_format` (prettier and SVGO).
- [ ] Added a location to `test/sample_locations.json` that shows the visual change.
- [ ] New kind of feature: added a legend entry and tried the Samples button.
- [ ] New tag usage: documented it in `scripts/taginfo_template.json`.
- [ ] New shield backgrounds: added them to `src/shieldtest.js`.
- [ ] New browser-independent JavaScript: added unit tests in `test/spec/` and ran `npm test`.

<!--
Optional: if an agent helped with this PR, it may add a summary of the diff
or its own testing below. Agent text must stay under this heading and must
not replace the sections above. Do not add a "Generated with ..." footer.

## Agent summary
-->
