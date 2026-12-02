export const examplePaper = {
  id: "example-comparison",
  title: "Example paper",
  abstract: "An abstract for testing.",
  image: "assets/personal/teddy-mark.svg",
  authors: [{ text: "Example Author" }],
  venue: "Example Journal",
  tags: [],
  link: "https://example.com/paper.pdf",
  citation: "Example Author, Example paper",
};

const method = {
  takeaway: "The main finding", intro: "A short introduction.",
  headline: "The method", method: "A short explanation.",
  figure: "assets/personal/teddy-mark.svg", figureCaption: "Method overview",
  steps: [{ title: "Measure", text: "Record the result." }],
};

const result = {
  highlight: "0.7", highlightLabel: "Score", highlightContext: "A single experiment",
  resultTitle: "Example results", resultNote: "Higher is better.",
  source: examplePaper.link, sourceLabel: "Paper", footnote: "Synthetic values for testing.",
};

export const examplePreviews = {
  comparison: {
    ...method, ...result, template: "comparison",
    rows: [{ label: "Condition A", value: "0.7", reference: "0.5", referenceLabel: "Reference" }],
  },
  budget: {
    ...method, ...result, template: "budget",
    rows: [{ label: "20%", value: "0.7", secondary: "0.5" }],
    ablationRows: [{ label: "Condition A", value: "0.6" }],
  },
  challenge: {
    ...method, ...result, template: "challenge",
    rows: [{ label: "Condition A", value: "70%", rank: "1" }],
    ablationRows: [{ label: "Condition B", value: "60%" }],
  },
};
