// 9Remote OpenCode V2 status plugin
const base = "http://localhost:2208/api/notify";
const post = (type, conv) => {
  const sid = process.env.NINE_REMOTE_SESSION_ID || "";
  if (!sid) return;
  let url = base + "?type=" + type + "&sessionId=" + encodeURIComponent(sid) + "&tool=opencode";
  if (conv) url += "&sessionID=" + encodeURIComponent(conv);
  try {
    fetch(url, { signal: AbortSignal.timeout(2000) }).catch(() => {});
  } catch {}
};

export default {
  id: "nine-remote-notify",
  async setup(api) {
    api.tool.hook("execute.before", (input) => {
      post("working", input?.sessionID);
    });
    api.tool.hook("execute.after", (input) => {
      post("working", input?.sessionID);
    });
    api.event.subscribe((event) => {
      const t = event?.type;
      if (!t) return;
      const conv =
        event?.data?.sessionID ||
        event?.properties?.sessionID ||
        event?.properties?.info?.sessionID ||
        event?.sessionID;
      if (t === "session.idle") return post("done", conv);
      if (t === "permission.asked" || t === "question.asked" || t === "session.error") {
        return post("blocked", conv);
      }
      if (
        t === "session.compacted" ||
        t === "permission.replied" ||
        t === "question.replied" ||
        t === "message.updated" ||
        t === "session.status"
      ) {
        return post("working", conv);
      }
    });
  },
};
