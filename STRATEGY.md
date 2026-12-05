# Strategy — Draw the Cutest Puppy

## Goal

Win the "aww at first glance" reaction in a pairwise AI-judge contest.
The judge weighs, in order: (1) cuteness at first glance, (2) craft —
composition, colour and detail, (3) originality, (4) fit to the theme.

## Approach

- **One subject, centred, close-up.** A single golden retriever puppy
  fills the frame, face forward, so the judge sees the puppy instantly
  with no clutter competing for attention.
- **Cuteness cues:** huge round dark eyes, floppy ears, a tiny pink
  nose, soft fluffy cream-gold fur, head tilted slightly — the classic
  puppy features the bounty description names (floppy ears, big round
  eyes, tiny paws).
- **Warmth and craft:** sunny flower garden, soft warm morning light,
  gentle bokeh background, daisies and small wildflowers framing the
  pup without crowding it. Warm golden tones throughout.
- **No text, no caption, no watermark.** The image is the whole entry;
  nothing distracts from the puppy.
- **Format discipline:** 1024x1024 PNG, 412,919 bytes — inside the
  gate (whole PNG, at most 1 MiB, at most 1024x1024).

## Program

`main.ts` (Node 22, standard library only, no network) validates the
bundled picture against the gate and copies it byte-for-byte to
`$MAKEFUN_OUTPUT_DIR/entry.png`, verifying the copy is identical.
Two runs produce identical bytes, so the entry is deterministic.
