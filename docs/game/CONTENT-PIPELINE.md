# ADHAM LAB 11 — Content Pipeline v0.1

## Decision

Keep the current React + Phaser runtime. Add a small JSON-first story layer before introducing a separate narrative compiler or additional runtime dependency.

This is the fastest low-risk option for the current scope:
- story content is data, not hard-coded into Phaser scenes;
- branch choices can converge on shared nodes, avoiding duplicated endings;
- scene, background, character, and mini-game identifiers are references, not embedded assets;
- the same content files can later be authored by AI or a visual editor;
- no new runtime package or build tool is required.

If the narrative later needs Ink-specific features (variables, complex conditions, functions, localization workflows), an Ink importer can be added behind this interface without replacing Phaser.

## Current foundation

- Runtime: `src/content/story.ts`
- Tests: `src/content/story.test.ts`
- The engine supports linear progression, branching choices, shared/converging nodes, and terminal nodes.
- Validation catches missing node references before a story is played.

## Content contract

Each story definition has:
- `id`: stable story identifier;
- `startNodeId`: first node;
- `nodes`: object keyed by node id.

Each node has:
- `id`, `sceneId`, `title`, `dialogue`;
- optional `backgroundAsset` and `characterAssetIds`;
- optional `miniGameId`;
- either `nextNodeId` for linear progression, or `choices` for branching;
- neither transition field for an ending node.

Example (illustrative IDs only; not approved story content):

```json
{
  "id": "adham-main-quest",
  "startNodeId": "opening",
  "nodes": {
    "opening": {
      "id": "opening",
      "sceneId": "comic-panel-01",
      "title": "Opening",
      "dialogue": "Story text goes here.",
      "backgroundAsset": "backgrounds/lab-01",
      "characterAssetIds": ["characters/adham"],
      "nextNodeId": "first-choice"
    },
    "first-choice": {
      "id": "first-choice",
      "sceneId": "comic-panel-02",
      "title": "Choose a route",
      "dialogue": "Choice prompt goes here.",
      "choices": [
        { "id": "route-a", "label": "Route A", "nextNodeId": "branch-a" },
        { "id": "route-b", "label": "Route B", "nextNodeId": "branch-b" }
      ]
    },
    "branch-a": {
      "id": "branch-a",
      "sceneId": "comic-panel-03a",
      "title": "Route A",
      "dialogue": "Branch A content.",
      "nextNodeId": "shared-ending"
    },
    "branch-b": {
      "id": "branch-b",
      "sceneId": "comic-panel-03b",
      "title": "Route B",
      "dialogue": "Branch B content.",
      "nextNodeId": "shared-ending"
    },
    "shared-ending": {
      "id": "shared-ending",
      "sceneId": "comic-panel-04",
      "title": "Shared ending",
      "dialogue": "Shared ending content."
    }
  }
}
```

## Integration boundary

The story engine does not create Phaser scenes or render UI. The application layer will:
1. load and validate a story definition;
2. render the current node's scene and dialogue;
3. render its choices, or call `advance()` for linear nodes;
4. launch `miniGameId` through a mini-game registry;
5. persist the current node and selected choices with the existing save system.

This keeps story logic testable without a browser or Phaser canvas.
