# Acting on review comments

A comment is a claim about the code. Check it, then act.

1. Read all of them first. Items can depend on each other. If one is unclear, ask about it before changing anything it could touch.
2. For each, look at the code and decide: right, wrong, or right but out of scope.
   - **Right:** make the smallest fix. If the same flaw sits elsewhere, fix it there too.
   - **Wrong:** reply with the evidence: the test, the caller, the reason it is this way.
   - **"Do it properly":** grep for real use. Unused code gets removed instead of improved.
   - **Conflicts with a decision the user made:** ask the user.
3. Order: blockers, then quick fixes, then the rest. One change at a time, test after each.
4. Reply on each thread with what changed and where, or why not. Skip thanks and agreement; the fix says it.

If your pushback turns out wrong, say so in a sentence and fix it.

Done when every comment has a fix or a reasoned reply, and the suite passes.
