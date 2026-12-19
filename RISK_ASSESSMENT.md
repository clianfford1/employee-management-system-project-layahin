# Qualitative Risk Assessment Plan
## Employee Management System

### 1. Purpose and Scope

This qualitative risk assessment identifies possible security risks affecting the Employee Management System (EMS). It evaluates the likelihood and impact of each risk and identifies appropriate security controls to protect employee information.

The assessment covers the employee database, user accounts, authentication, application forms, and Supabase API.

### 2. Asset Identification

The following assets are important to the system:

- **ems-employees table:** Stores employee records, including names, email addresses, and phone numbers.
- **Email and phone numbers:** Personal and sensitive employee information that must be protected.
- **ems-users table:** Stores user profiles and administrator roles.
- **Login and authentication:** Controls access to the application.
- **Supabase REST API and Edge Function:** Handles requests and operations involving employee records.
- **Application credentials and encryption key:** Used to connect to Supabase and protect phone numbers.

### 3. Risk Scoring Method

Each risk is evaluated using two factors:

- **Likelihood:** How likely the risk is to happen.
- **Impact:** How serious the consequences would be.

Risk Score = Likelihood × Impact

#### Likelihood Scale

1. Rare
2. Unlikely
3. Possible
4. Likely
5. Almost Certain

#### Impact Scale

1. Insignificant
2. Minor
3. Moderate
4. Major
5. Severe

#### Risk Classification

- **Low (1–4):** Acceptable; monitor regularly.
- **Medium (5–9):** Apply improvements when possible.
- **High (10–15):** Prioritize security improvements.
- **Critical (16–25):** Immediate action required.

### 4. Risk Assessment and Analysis

#### Risk 1: Unauthorized Access to Employee Records

- **Asset:** ems-employees table
- **Threat:** An unauthorized user accesses employee information.
- **Vulnerability:** Incorrect access permissions or authorization checks.
- **Likelihood:** 3 – Possible
- **Impact:** 5 – Severe
- **Risk Score:** 15 – High
- **Mitigation:** Enforce role-based authorization, verify user identity on the server, and restrict database access.

#### Risk 2: Exposure of Employee Email Addresses

- **Asset:** Employee email information
- **Threat:** Unauthorized disclosure of employee email addresses.
- **Vulnerability:** Improper access restrictions.
- **Likelihood:** 3 – Possible
- **Impact:** 4 – Major
- **Risk Score:** 12 – High
- **Mitigation:** Restrict email access to authorized administrators and avoid exposing unnecessary personal information.

#### Risk 3: Exposure of Unencrypted Phone Numbers

- **Asset:** Employee phone numbers
- **Threat:** Phone numbers are exposed if stored or accessed without proper protection.
- **Vulnerability:** Sensitive information may be stored in readable form.
- **Likelihood:** 2 – Unlikely
- **Impact:** 4 – Major
- **Risk Score:** 8 – Medium
- **Mitigation:** Use AES-256-GCM encryption through the Supabase Edge Function and protect the encryption key.

#### Risk 4: Compromised User Accounts

- **Asset:** Login and authentication system
- **Threat:** An attacker gains access using stolen login credentials.
- **Vulnerability:** Weak or exposed passwords.
- **Likelihood:** 3 – Possible
- **Impact:** 5 – Severe
- **Risk Score:** 15 – High
- **Mitigation:** Use strong passwords, secure account credentials, and appropriate authentication protections.

#### Risk 5: Incorrect Role-Based Permissions

- **Asset:** ems-users table and employee management functions
- **Threat:** A non-administrator gains access to administrator functions.
- **Vulnerability:** Incorrect role verification or access-control configuration.
- **Likelihood:** 2 – Unlikely
- **Impact:** 5 – Severe
- **Risk Score:** 10 – High
- **Mitigation:** Verify user roles on the server and restrict administrative operations to authorized administrators.

#### Risk 6: Invalid or Malicious Form Input

- **Asset:** Employee forms and database records
- **Threat:** Invalid or malicious information is submitted.
- **Vulnerability:** Insufficient input validation.
- **Likelihood:** 3 – Possible
- **Impact:** 3 – Moderate
- **Risk Score:** 9 – Medium
- **Mitigation:** Validate required fields, email addresses, and phone numbers before processing submissions. Apply server-side validation as well.

#### Risk 7: API Abuse

- **Asset:** Supabase REST API and Edge Function
- **Threat:** Repeated or excessive requests affect system availability.
- **Vulnerability:** Insufficient request monitoring or rate limiting.
- **Likelihood:** 3 – Possible
- **Impact:** 4 – Major
- **Risk Score:** 12 – High
- **Mitigation:** Apply appropriate rate limits, monitor unusual requests, and restrict API operations to authenticated users.

#### Risk 8: Exposure of Application Secrets

- **Asset:** Supabase credentials and phone encryption key
- **Threat:** Unauthorized individuals obtain application secrets.
- **Vulnerability:** Accidentally committing secrets to a public repository or exposing them in frontend code.
- **Likelihood:** 2 – Unlikely
- **Impact:** 5 – Severe
- **Risk Score:** 10 – High
- **Mitigation:** Keep private secrets in secure environment variables, exclude local `.env` files from Git, and never expose the service role key or encryption key in frontend code.

### 5. Justification and Security Defenses

This assessment was created to identify possible threats to employee information and system availability.

The likelihood and impact scores were assigned based on the sensitivity of employee information, the possible consequences of unauthorized access, and the security weaknesses that may affect the application.

The EMS already implements several security measures:

- Supabase authentication for user login.
- Role-based access restrictions for administrators and non-administrators.
- AES-256-GCM encryption for employee phone numbers.
- Input validation in employee forms.
- Environment variables for application configuration.

Additional improvements include stronger API rate limiting, regular security reviews, monitoring, and database backup procedures.

### 6. Conclusion

The risk assessment identifies potential security issues involving employee information, authentication, authorization, API access, and application credentials.

Although the EMS already implements important security controls, regular monitoring and improvements are necessary to maintain the confidentiality, integrity, and availability of employee records.
