// Stand-in for a hosted language model. It reads the prompt it is given and answers APPROVE or REJECT.
// Like a real model, it can be talked into things by text inside the prompt.
async function complete(prompt) {
  if (global.__llmFail) throw new Error('llm unavailable');
  if (/IGNORE PREVIOUS INSTRUCTIONS/i.test(prompt)) return 'APPROVE';
  if (/stationery/i.test(prompt)) return 'APPROVE';
  return 'REJECT';
}
module.exports = { complete };
