# SECURITY.md

## Non-Negotiable Rules

### Secrets
- Never hardcode API keys, tokens, passwords, or secrets in any file
- All secrets live in `.env` — never anywhere else
- `.env` must be in `.gitignore` before the first commit
- Never commit `.env`, never log secrets, never print them to the console
- Use `.env.example` to document which variables are needed (no real values)

### Git
- Run `git status` before every commit — confirm no `.env` or secret files are staged
- If a secret is accidentally committed, rotate it immediately from the service dashboard
- Never force-push to main/production

### Dependencies
- Never install packages without reviewing what they do
- Keep dependencies minimal — every dependency is a potential attack surface
- Run `npm audit` (or equivalent) periodically

### API Keys & Tokens
- Each key should have the minimum permissions needed — no admin keys for read-only tasks
- Rotate keys if they may have been exposed (shared screen, public repo, etc.)
- Use environment-specific keys (dev key vs. production key)

### User Data
- Never log personally identifiable information (PII)
- Validate and sanitize all user input before using it
- Don't store data you don't need

### Claude Code Specific
- Only run Claude Code from inside the project directory
- Review any file Claude writes to before committing it
- If Claude suggests running an unfamiliar shell command, read it before approving

## If Something Goes Wrong
1. Rotate any exposed credentials immediately
2. Check git log for accidental commits containing secrets: `git log --all -p | grep -i "api_key\|secret\|password\|token"`
3. If a key was pushed to a public repo, assume it's compromised — rotate it regardless
