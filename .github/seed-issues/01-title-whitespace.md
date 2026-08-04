# Task titles keep the spaces I accidentally typed

If I paste a task in with a leading space, or hit space before hitting Add, the task saves
with that space still on it. It looks fine in the input but wrong in the list, because the
title ends up indented by a character compared to everything else.

Same thing on the other end: `"Buy milk "` and `"Buy milk"` show up as two different-looking
rows even though they are the same task to me.

Empty titles are already rejected, so something is looking at the whitespace. It just is not
cleaning it up before saving.

Steps:

1. `vp run web#dev`
2. Add a task typed as `  Buy milk  `
3. It renders with the padding intact, and reloading keeps it that way.
