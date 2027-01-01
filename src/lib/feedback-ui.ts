import type { FeedbackUi } from "@/components/Feedback";

/** Labels the public source link from this locale's UI messages. */
export function feedbackUi(ui: Record<string, string>): FeedbackUi {
  return { contactGithub: ui.contactGithub };
}
