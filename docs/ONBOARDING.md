# CLEANIX Company Onboarding

## Flow
1. Authenticated & verified users without an active `company_memberships` record are directed to `/onboarding`.
2. **Step 01 — Business Information**: Company name, `+998` phone, optional email, city (Uzbekistan), optional address.
3. **Step 02 — Business Type**: Multi-select service categories.
4. **Step 03 — Company Settings**: Language (`uz`/`ru`), currency (`UZS`), timezone (`Asia/Tashkent`), order prefix.
5. **Multi-Company**: Users with multiple active memberships use `/select-company`.
