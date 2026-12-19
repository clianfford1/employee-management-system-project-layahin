# Qualitative Risk Assessment Plan
## Employee Management System

### 1. Purpose and Scope

This qualitative risk assessment identifies possible security risks affecting the Employee Management System (EMS). It evaluates the likelihood and impact of each risk and identifies appropriate security controls to protect employee information.

The assessment covers the employee database, user accounts, authentication, application forms, Supabase API, and application credentials.

### 2. Asset Identification

The following assets are important to the system:

- **ems-employees table:** Stores employee records, including first name, middle name, last name, extension name, email, and phone number.
- **Email and phone numbers:** Personal employee information that must be protected.
- **ems-users table:** Stores user profiles and administrator roles.
- **Login and authentication:** Controls access to the application.
- **Supabase REST API and Edge Function:** Handles requests and operations involving employee records.
- **Application credentials and encryption key:** Used to connect to Supabase and protect phone numbers.

No additional custom employee columns have been added.

### 3. Risk Scoring Method

Each risk is evaluated using two factors:

- **Likelihood:** How likely the risk is to happen.
- **Impact:** How serious the consequences would be.

**Risk Score = Likelihood × Impact**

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

#### 5×5 Likelihood–Impact Matrix

Each cell shows the calculated risk score and its classification.

```text
                     IMPACT
LIKELIHOOD       1       2       3       4       5

5 - Almost      5 M    10 H    15 H    20 C    25 C
    Certain

4 - Likely      4 L     8 M    12 H    16 C    20 C

3 - Possible    3 L     6 M     9 M    12 H    15 H

2 - Unlikely    2 L     4 L     6 M     8 M    10 H

1 - Rare        1 L     2 L     3 L     4 L     5 M
```

**Classification:**

- L – Low (1–4): Acceptable; monitor regularly.
- M – Medium (5–9): Apply improvements when possible.
- H – High (10–15): Prioritize security improvements.
- C – Critical (16–25): Immediate action required.

The scores below represent qualitative estimates of the remaining risk based on the current system design and implemented controls. They are not based on measured incident statistics.

### 4. Risk Assessment and Analysis

#### Risk 1: Unauthorized Access to Employee Records

- **Asset:** ems-employees table
- **Threat:** An unauthorized user accesses employee information.
- **Vulnerability:** Incorrect access permissions or authorization checks.
- **Likelihood:** 3 – Possible
- **Impact:** 5 – Severe
- **Risk Score:** 15 – High
- **Justification:** Unauthorized access is possible if an access-control weakness exists. The impact is severe because employee records contain personal information that could be exposed or misused.
- **Mitigation:** Enforce role-based authorization, verify user identity on the server, and restrict database access.

#### Risk 2: Exposure of Employee Email Addresses

- **Asset:** Employee email information
- **Threat:** Unauthorized disclosure of employee email addresses.
- **Vulnerability:** Improper access restrictions.
- **Likelihood:** 3 – Possible
- **Impact:** 4 – Major
- **Risk Score:** 12 – High
- **Justification:** Email addresses may be exposed through incorrect permissions or application responses. The impact is major because exposed addresses can be used for phishing, spam, or targeted attacks.
- **Mitigation:** Restrict email access to authorized administrators and avoid exposing unnecessary personal information.

#### Risk 3: Exposure of Unencrypted Phone Numbers

- **Asset:** Employee phone numbers
- **Threat:** Phone numbers are exposed if stored or accessed without proper protection.
- **Vulnerability:** Sensitive information may be stored in readable form if encryption is not correctly applied.
- **Likelihood:** 2 – Unlikely
- **Impact:** 4 – Major
- **Risk Score:** 8 – Medium
- **Justification:** The likelihood is lower because the system already uses AES-256-GCM encryption through a Supabase Edge Function. However, the impact remains major because exposed phone numbers could compromise employee privacy.
- **Mitigation:** Maintain encryption for both insert and update operations and protect the encryption key.

#### Risk 4: Compromised User Accounts

- **Asset:** Login and authentication system
- **Threat:** An attacker gains access using stolen login credentials.
- **Vulnerability:** Weak or exposed passwords.
- **Likelihood:** 3 – Possible
- **Impact:** 5 – Severe
- **Risk Score:** 15 – High
- **Justification:** Account compromise is possible through phishing or password theft. The impact is severe because a compromised administrator account could allow unauthorized access to employee records and administrative functions.
- **Mitigation:** Use strong passwords, secure account credentials, and appropriate authentication protections.

#### Risk 5: Incorrect Role-Based Permissions

- **Asset:** ems-users table and employee management functions
- **Threat:** A non-administrator gains access to administrator functions.
- **Vulnerability:** Incorrect role verification or access-control configuration.
- **Likelihood:** 2 – Unlikely
- **Impact:** 5 – Severe
- **Risk Score:** 10 – High
- **Justification:** The application already implements role-based restrictions, reducing the likelihood. However, an incorrect server-side permission check could allow unauthorized users to modify or delete employee records, resulting in severe consequences.
- **Mitigation:** Verify user roles on the server and restrict administrative operations to authorized administrators.

#### Risk 6: Invalid or Malicious Form Input

- **Asset:** Employee forms and database records
- **Threat:** Invalid or malicious information is submitted.
- **Vulnerability:** Insufficient input validation.
- **Likelihood:** 3 – Possible
- **Impact:** 3 – Moderate
- **Risk Score:** 9 – Medium
- **Justification:** Users may accidentally or intentionally submit invalid information. The impact is moderate because incorrect data can affect record accuracy and system operations.
- **Mitigation:** Validate required fields, email addresses, and phone numbers before processing submissions. Apply server-side validation as well.

#### Risk 7: API Abuse

- **Asset:** Supabase REST API and Edge Function
- **Threat:** Repeated or excessive requests affect system availability.
- **Vulnerability:** Insufficient request monitoring or rate limiting.
- **Likelihood:** 3 – Possible
- **Impact:** 4 – Major
- **Risk Score:** 12 – High
- **Justification:** Automated or repeated requests could affect the availability of the application. The impact is major because users may be unable to access or manage employee records.
- **Mitigation:** Apply appropriate rate limits, monitor unusual requests, and restrict API operations to authenticated users.

#### Risk 8: Exposure of Application Secrets

- **Asset:** Supabase credentials and phone encryption key
- **Threat:** Unauthorized individuals obtain application secrets.
- **Vulnerability:** Accidentally committing secrets to a public repository or exposing them in frontend code.
- **Likelihood:** 2 – Unlikely
- **Impact:** 5 – Severe
- **Risk Score:** 10 – High
- **Justification:** The project uses environment variables and excludes the local `.env` file from Git. However, accidental exposure remains possible. The impact is severe because compromised credentials could allow unauthorized access to backend resources.
- **Mitigation:** Keep private secrets in secure environment variables, exclude local `.env` files from Git, and never expose the service role key or encryption key in frontend code.

### 5. Justification and Security Defenses

This assessment was created to identify possible threats to employee information and system availability. It helps prioritize security improvements based on the likelihood of an incident and the possible damage it could cause.

The highest-priority risks are unauthorized access, compromised administrator accounts, API abuse, and exposure of application secrets. These risks can affect employee privacy, data integrity, and system availability.

The EMS already implements several security measures:

- Supabase authentication for user login.
- Role-based access restrictions for administrators and non-administrators.
- AES-256-GCM encryption for employee phone numbers.
- Input validation in employee forms.
- Environment variables for application configuration.

These controls reduce certain risks, but they do not eliminate every possible vulnerability. Additional improvements include stronger API rate limiting, regular security reviews, monitoring, and database backup procedures.

The likelihood and impact ratings were selected based on the system's current controls, possible weaknesses, and the sensitivity of employee information. High risks receive greater priority because their potential consequences could seriously affect employee privacy or system operations.

### 6. Conclusion

The risk assessment identifies potential security issues involving employee information, authentication, authorization, API access, and application credentials.

Although the EMS already implements important security controls, regular monitoring and improvements are necessary to maintain the confidentiality, integrity, and availability of employee records.
