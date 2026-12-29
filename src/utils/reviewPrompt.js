// When the dashboard asks a client who hasn't reviewed Fitness Zone yet to
// leave a review. Not in their first week (nothing to say yet), then again a
// week after each "Maybe later", three times at most.
const DAY_MS = 24 * 60 * 60 * 1000;
const FIRST_ASK_DAYS = 7;
const ASK_AGAIN_DAYS = 7;
const MAX_ASKS = 3;

const keyFor = (client) => `review_prompt_${client._id}`;

const readState = (client) => {
  try {
    return JSON.parse(localStorage.getItem(keyFor(client))) || {};
  } catch {
    return {};
  }
};

export const shouldAskForReview = (client, now = Date.now()) => {
  if (!client?._id) return false;
  const joined = new Date(client.createdAt).getTime();
  if (!(now - joined >= FIRST_ASK_DAYS * DAY_MS)) return false;
  const { count = 0, next = 0 } = readState(client);
  return count < MAX_ASKS && now >= next;
};

// "Maybe later", or closed.
export const postponeReviewPrompt = (client, now = Date.now()) => {
  if (!client?._id) return;
  try {
    const { count = 0 } = readState(client);
    localStorage.setItem(
      keyFor(client),
      JSON.stringify({ count: count + 1, next: now + ASK_AGAIN_DAYS * DAY_MS }),
    );
  } catch {
    // private mode etc. — it just asks again next visit
  }
};

// Within 15 minutes before to 10 minutes after a class starts: they're here
// to press Join.
export const nearClassStart = (classes, now = Date.now()) =>
  (classes || []).some((c) => {
    if (c.status === "cancelled") return false;
    const start = new Date(c.datetime).getTime();
    return now >= start - 15 * 60 * 1000 && now <= start + 10 * 60 * 1000;
  });
