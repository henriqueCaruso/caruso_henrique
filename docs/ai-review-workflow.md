# AI Review Package Workflow

## Zero-Cost AI Review Process
To avoid requiring paid API keys or complex backend proxies, **Career Evidence** uses an offline prompt package generation approach.

### Workflow Steps
1. Navigate to `/studio`.
2. Click **Download .md AI Package**.
3. Open the downloaded `.md` file in any text editor.
4. Copy the entire file and paste it into ChatGPT, Gemini, or Claude.
5. The external AI assistant analyzes the profile for clarity, flow, and conciseness while enforcing a strict **zero-hallucination** rule.
6. The AI assistant returns the revised profile JSON inside a markdown codeblock.
7. Copy the returned JSON and import it back into Local Studio via **Import Profile JSON**.
8. Local Studio validates the schema and updates the browser view instantly.
