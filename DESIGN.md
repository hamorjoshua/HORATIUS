# 09 · Relay Paths (Relay-Bridge Network): design notes

Living brainstorm doc.

## Pitch
Same return-path graph as Anchor Shift. The inner ring yields nothing but acts as corridors you must hold, and you can sacrifice a cut-off token to blast away an adjacent blocker.

## Core loop
- Place tokens (each draws a blocker). Tokens physically block blockers from landing on their node.
- **Breach sacrifice:** a disconnected token next to a blocker can be destroyed to remove it, possibly reconnecting others (and can chain).
- Win: 26 points in 8 rounds.

## What's interesting
- Zero-yield junctions make "guard the corridor" a real role for tokens.
- Sacrifice chaining is a fun dramatic moment.

## What isn't working yet
- Too easy: random play wins ~76%.
- Overlaps with Anchor Shift and Hold or Extract.

## Ideas
- Fold the corridor tokens and the sacrifice into **Hold or Extract** as optional rules.

## Series-wide note
The UI always starts from seed 1 (`initRun()` / `initRun(1)` in `src/ui.js`), so every run is the same, even where the rules call for a shuffle. Fix this before judging replay value.
