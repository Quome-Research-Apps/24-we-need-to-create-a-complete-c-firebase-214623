"use server";

import { getSmartTaskSuggestions } from "@/ai/flows/smart-task-suggestions";

export async function fetchTaskSuggestionsAction(keywords: string) {
  if (!keywords) {
    return { suggestions: [], error: "Keywords cannot be empty." };
  }

  // In a real app, past activities would be fetched from a database for the current user.
  const pastActivities = 
    "Drafted discovery requests; " +
    "Client meeting regarding case strategy; " +
    "Researched precedent for motion to dismiss; " +
    "Prepared witness for deposition; " +
    "Reviewed and summarized medical records; " +
    "Filed a motion with the court; " +
    "Negotiated settlement terms with opposing counsel.";

  try {
    const result = await getSmartTaskSuggestions({ keywords, pastActivities });
    return { suggestions: result.suggestions, error: null };
  } catch (error) {
    console.error("AI Suggestion Error:", error);
    return { suggestions: [], error: "Failed to fetch smart suggestions from the AI model." };
  }
}
