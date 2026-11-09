// Next.js client technology setup returning the selected configuration.

async function setupNextJS(
  askChoice,
  knowledge,
  frameworkKey = "next",
  preferredApiFrameworkKey = null,
) {
  const definition = knowledge.client?.frameworks?.[frameworkKey];

  if (!definition) {
    throw new Error(`Unknown client framework key: ${frameworkKey}`);
  }

  return {
    configuration: {
      type: "client",
      language: "javascript",
      framework: definition.name,
      frameworkKey,
      apiFramework: null,
      apiFrameworkKey: "javascript",
    },
  };
}

export default setupNextJS;
