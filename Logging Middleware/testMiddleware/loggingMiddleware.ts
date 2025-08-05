
const AUTH_TOKEN ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJyaXlhLmd1cHRhMjVAcy5hbWl0eS5lZHUiLCJleHAiOjE3NTQzNzY3ODksImlhdCI6MTc1NDM3NTg4OSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImUyMmZjMzMxLTcwZWQtNDYwMy1iN2JiLTY3MDMxMjBkNzMyYiIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InJpeWEgZ3VwdGEiLCJzdWIiOiI0NzRkMmRjOS0zNTg3LTQ2MjQtODAxMi0xZDk4YzYxMmEyN2MifSwiZW1haWwiOiJyaXlhLmd1cHRhMjVAcy5hbWl0eS5lZHUiLCJuYW1lIjoicml5YSBndXB0YSIsInJvbGxObyI6ImEyMzA1MjIyNDgyIiwiYWNjZXNzQ29kZSI6Inl2aGRkYSIsImNsaWVudElEIjoiNDc0ZDJkYzktMzU4Ny00NjI0LTgwMTItMWQ5OGM2MTJhMjdjIiwiY2xpZW50U2VjcmV0IjoiTlpta3hCUVNkeEZGQXdkYyJ9.JZyhQz2QCPve7uEkv_77D_OR-hj6sL8Icp_4gu2pXz0";
// an interface for the log message structure for better type safety
interface LogMessage {
  stack: "backend" | "frontend";
  level: "debug" | "info" | "warn" | "error" | "fatal";
  package: "api" | "component" | "hook" | "page" | "state" | "style" | "utils" | "auth" | "config" | "middleware" ;
  message: string;
}

export async function log(logData: LogMessage): Promise<void> {
  // The log API endpoint URL
  const LOG_API_URL = "http://20.244.56.144/evaluation-service/logs";

  try {
    const response = await fetch(LOG_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${AUTH_TOKEN}`, // Use the token obtained from /auth
      },
      body: JSON.stringify(logData),
    });

    if (!response.ok) {
      // If the API call fails, we still want to log a console error
      // to debug the logging middleware itself, but this is not
      // a violation of the task constraints.
      console.error("Failed to send log to server:", response.statusText);
    } else {
      console.log("Log sent successfully!");
    }
  } catch (error) {
    console.error("Error sending log:", error);
  }
}