# CLEANIX RLS Permission Matrix

| Entity | Platform Admin | Company Owner | Manager | Operator | Cleaning Employee | Courier | Customer | Anon |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `companies` | Read | Read/Update | Read | Read | Read | Read | Read | Deny |
| `company_memberships` | Read | Full | Read | Own | Own | Own | Own | Deny |
| `customers` | Deny | Full | Full | Full | Deny | Deny | Own | Deny |
| `customer_notes` | Deny | Full | Full | Full | Deny | Deny | Deny | Deny |
| `orders` | Deny | Full | Full | Full | Assigned | Assigned | Own | Deny |
| `deliveries` | Deny | Full | Full | Full | Deny | Assigned | Deny | Deny |
| `payments` / `expenses` | Deny | Full | Full | Deny | Deny | Deny | Deny | Deny |
| `subscriptions` | Full | Read | Deny | Deny | Deny | Deny | Deny | Deny |
| `audit_logs` | Read | Read | Deny | Deny | Deny | Deny | Deny | Deny |
