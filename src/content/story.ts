export type StoryChoice = {
  id: string;
  label: string;
  nextNodeId: string;
};

export type StoryNode = {
  id: string;
  sceneId: string;
  title: string;
  dialogue: string;
  backgroundAsset?: string;
  characterAssetIds?: string[];
  miniGameId?: string;
  nextNodeId?: string;
  choices?: StoryChoice[];
};

export type StoryDefinition = {
  id: string;
  startNodeId: string;
  nodes: Record<string, StoryNode>;
};

export function validateStoryDefinition(input: unknown): string[] {
  const errors: string[] = [];
  if (!isRecord(input)) return ["Story definition must be an object."];

  if (typeof input.id !== "string" || !input.id.trim()) errors.push("Story id is required.");
  if (typeof input.startNodeId !== "string" || !input.startNodeId.trim()) {
    errors.push("A startNodeId is required.");
  }
  if (!isRecord(input.nodes)) {
    errors.push("Story nodes must be an object keyed by node id.");
    return errors;
  }

  const nodes = input.nodes;
  if (typeof input.startNodeId === "string" && !Object.hasOwn(nodes, input.startNodeId)) {
    errors.push(`Start node "${input.startNodeId}" does not exist.`);
  }

  for (const [key, value] of Object.entries(nodes)) {
    if (!isRecord(value)) {
      errors.push(`Node "${key}" must be an object.`);
      continue;
    }
    if (value.id !== key) errors.push(`Node key "${key}" must match its id.`);
    if (typeof value.sceneId !== "string" || !value.sceneId.trim()) {
      errors.push(`Node "${key}" needs a sceneId.`);
    }
    if (typeof value.title !== "string" || typeof value.dialogue !== "string") {
      errors.push(`Node "${key}" needs title and dialogue text.`);
    }

    const choices = value.choices;
    if (choices !== undefined && !Array.isArray(choices)) {
      errors.push(`Node "${key}" choices must be an array.`);
    } else if (Array.isArray(choices)) {
      if (typeof value.nextNodeId === "string") {
        errors.push(`Node "${key}" cannot define both choices and nextNodeId.`);
      }
      const choiceIds = new Set<string>();
      for (const choice of choices) {
        if (!isRecord(choice) || typeof choice.id !== "string" ||
          typeof choice.label !== "string" || typeof choice.nextNodeId !== "string") {
          errors.push(`Node "${key}" contains an invalid choice.`);
          continue;
        }
        if (choiceIds.has(choice.id)) errors.push(`Node "${key}" has duplicate choice id "${choice.id}".`);
        choiceIds.add(choice.id);
        if (!Object.hasOwn(nodes, choice.nextNodeId)) {
          errors.push(`Choice "${choice.id}" in node "${key}" points to missing node "${choice.nextNodeId}".`);
        }
      }
    }

    if (typeof value.nextNodeId === "string" && !Object.hasOwn(nodes, value.nextNodeId)) {
      errors.push(`Node "${key}" points to missing node "${value.nextNodeId}".`);
    }
  }

  return errors;
}

export class StoryEngine {
  private currentNodeId: string;

  constructor(private readonly definition: StoryDefinition) {
    const errors = validateStoryDefinition(definition);
    if (errors.length > 0) throw new Error(`Invalid story definition: ${errors.join(" ")}`);
    this.currentNodeId = definition.startNodeId;
  }

  getCurrentNode(): StoryNode {
    return this.definition.nodes[this.currentNodeId];
  }

  getCurrentNodeId(): string {
    return this.currentNodeId;
  }

  isEnding(): boolean {
    const node = this.getCurrentNode();
    return !node.nextNodeId && (!node.choices || node.choices.length === 0);
  }

  advance(): boolean {
    const nextNodeId = this.getCurrentNode().nextNodeId;
    if (!nextNodeId) return false;
    this.currentNodeId = nextNodeId;
    return true;
  }

  choose(choiceId: string): boolean {
    const choice = this.getCurrentNode().choices?.find((item) => item.id === choiceId);
    if (!choice) return false;
    this.currentNodeId = choice.nextNodeId;
    return true;
  }
}

function isRecord(value: unknown): value is Record<string, any> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
