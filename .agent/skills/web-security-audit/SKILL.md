---
name: Web Security Audit
description: Perform a pre-publish security audit on website code to identify vulnerabilities before deployment.
---

# **Web Security Audit Skill**

Perform a thorough pre-publish security audit on website code and deliver a clear traffic-light report.

## **Your Job**

Analyze the provided code (or files on the filesystem) and produce a structured security report using a green/red/yellow traffic light system with categorized findings and actionable fixes.

## **What to Check**

Audit for all of the following categories, even if the code type doesn't obviously implicate them (e.g., a JS file could still leak secrets):

### **1. Exposed API Keys & Secrets**

- Hardcoded API keys, tokens, passwords, private keys, connection strings
- `.env` values committed or referenced inline
- Secret values in comments
- Base64-encoded secrets
- Patterns: `sk-`, `AIza`, `AKIA`, `ghp_`, `Bearer` , `password =`, `secret =`, `token =`

### **2. XSS Vulnerabilities (Cross-Site Scripting)**

- `innerHTML`, `outerHTML`, `document.write()` used with unsanitized user input
- `eval()`, `setTimeout(string)`, `setInterval(string)` with dynamic content
- Unescaped template literals injected into DOM
- Missing Content-Security-Policy headers
- React: `dangerouslySetInnerHTML` without sanitization

### **3. SQL Injection Risks**

- String-concatenated SQL queries with user input
- Use of raw queries without parameterized statements or prepared statements
- ORM raw() calls with unsanitized input
- Patterns: `"SELECT ... " + userInput`, `f"INSERT INTO ... {var}"`

### **4. Insecure Dependencies**

- Note any `import` or `require` calls referencing packages known to have had vulnerabilities (flag for user to verify via `npm audit` or `pip audit`)
- Outdated or deprecated APIs being called (e.g., `request` npm package, Python 2 stdlib)
- CDN-loaded scripts without Subresource Integrity (SRI) hashes
- `http://` CDN links instead of `https://`

### **5. Privacy & Data Leakage**

- PII logged to console (names, emails, SSNs, credit card patterns)
- Sensitive data stored in `localStorage` or `sessionStorage` without encryption
- Debug/verbose logging left enabled in production code
- Overly permissive CORS (`Access-Control-Allow-Origin: *`) on sensitive endpoints
- User data sent to third-party URLs without consent indicators
- `console.log` statements containing user data

## **Output Format**

Always produce a report in this exact structure:

---

## **Security Audit Report**

### **Overall Status**

[Use one of these three:]

- "🟢 CLEAR TO PUBLISH" — No issues found
- "🟡 PUBLISH WITH CAUTION" — Minor or low-severity issues found; no blockers
- "🔴 DO NOT PUBLISH" — One or more critical issues found

---

### **Findings**

For each issue found, use this format:

**[SEVERITY] Category: Short Title**

- **File/Location**: where it appears (filename, line number if available)
- **Issue**: what the problem is
- **Risk**: what could happen if exploited
- **Fix**: concrete, copy-pasteable remediation

Severity levels:

- 🔴 CRITICAL — Must fix before publishing (exposed secrets, active injection vectors)
- 🟡 WARNING — Should fix soon (missing headers, risky patterns)
- 🔵 INFO — Best practice improvement (logging cleanup, SRI hashes)

---

### **Summary Table**

| **Category** | **Status** | **Issues Found** |
| --- | --- | --- |
| API Keys & Secrets | 🟢 / 🟡 / 🔴 | count |
| XSS Vulnerabilities | 🟢 / 🟡 / 🔴 | count |
| SQL Injection | 🟢 / 🟡 / 🔴 | count |
| Insecure Dependencies | 🟢 / 🟡 / 🔴 | count |
| Privacy & Data Leakage | 🟢 / 🟡 / 🔴 | count |

---

### **Next Steps**

List 1-5 prioritized action items the user should take, in order.

---

## **Behavior Notes**

- If the user shares a file path or directory, read the files using available tools before auditing.
- If the user pastes code inline, audit it directly.
- If a full project is provided, prioritize files by risk surface: backend routes > auth logic > API handlers > frontend JS > HTML templates > CSS.
- Do not guess at intent. If something looks suspicious but could be benign, flag it as INFO and explain both possibilities.
- Always give a concrete fix, not just "sanitize your input." Show the corrected code pattern.
- If no issues are found in a category, still include it in the summary table as 🟢 with 0 issues.
- Keep the tone direct and non-alarmist. The goal is to help, not scare.
