# Contributing to Career Evidence

Thank you for your interest in contributing to **Career Evidence**!

## How to Contribute

1. **Fork the Repository**: Create your own copy of the repository on GitHub.
2. **Clone & Install**:
   ```bash
   git clone https://github.com/your-username/career-evidence.git
   cd career-evidence
   npm install
   ```
3. **Create a Feature Branch**:
   ```bash
   git checkout -b feature/my-new-feature
   ```
4. **Test Your Changes**:
   ```bash
   npm run build
   npm run lint
   ```
5. **Submit a Pull Request**: Explain the purpose of your pull request and link any relevant issues.

## Guidelines
- Maintain strict TypeScript type safety without using `any`.
- Respect bilingual support (`en` and `pt`) for any new UI components or text fields.
- Do NOT add external API keys, server backends, or paid dependencies to the core SPA.
