# Entity-Relationship Diagram (Mermaid)

Source: Compliance_Matrix_Enhanced_FINAL_v13.xlsx (source of truth). All entities map to Google Sheets tabs in `docs/SHEETS_SCHEMA.md`.

```mermaid
erDiagram
    COMPANY ||--o{ PROJECT : owns
    COMPANY ||--o{ SUBSIDIARY : has
    PROJECT ||--o{ PHASE : contains
    PHASE ||--o{ BUILDING : contains
    BUILDING ||--o{ UNIT : contains
    PROJECT ||--o{ UNIT : "units belong"

    UNIT ||--o{ PRICE_LIST : priced_by
    UNIT ||--o{ PRICE_OFFER : offered_in
    UNIT ||--o{ HOLD : held_by
    UNIT ||--o{ BOOKING : booked_by
    UNIT ||--o{ RESERVATION : reserved_by
    UNIT ||--o{ CONTRACT : sold_via
    UNIT ||--o{ UNIT_RELOCATION : relocated
    UNIT ||--o{ UNIT_UPGRADE : upgraded
    UNIT ||--o{ UNIT_DOWNGRADE : downgraded
    UNIT ||--o{ UNIT_CONSOLIDATION : consolidated

    LEAD ||--o{ LEAD_ACTIVITY : has
    LEAD ||--o{ EOI : creates
    LEAD }o--|| CUSTOMER : converts_to
    LEAD }o--|| USER : assigned_to
    LEAD }o--o{ BROKER : sourced_by

    CUSTOMER ||--o{ CONTRACT : buyer
    CUSTOMER ||--o{ CO_BUYER : has
    CUSTOMER ||--o{ EOI : requests
    CUSTOMER ||--o{ HOLD : requests
    CUSTOMER ||--o{ BOOKING : requests
    CUSTOMER ||--o{ RESERVATION : requests

    EOI ||--o{ EOI_ALLOCATION : allocates
    EOI ||--|| HOLD : "converts to"
    HOLD ||--|| BOOKING : "converts to (72h)"
    BOOKING ||--|| RESERVATION : "converts to"
    RESERVATION ||--|| CONTRACT : "converts to"

    CONTRACT ||--o{ INSTALLMENT : schedules
    CONTRACT ||--o{ FEE : incurs
    CONTRACT ||--o{ SETTLEMENT : settles
    CONTRACT ||--o{ BROKER_COMMISSION : pays
    CONTRACT ||--o{ SALES_COMMISSION : pays
    CONTRACT ||--o{ CONTRACT_SIGNOFF : approved_by

    PAYMENT_PLAN ||--o{ INSTALLMENT : generates
    PAYMENT_PLAN }o--|| PROJECT : for

    BROKER ||--o{ BROKER_CONTRACT : has
    BROKER_CONTRACT ||--o{ BROKER_COMMISSION : earns
    BROKER_COMMISSION }o--|| CONTRACT : from

    SALES_COMMISSION }o--|| USER : earner
    SALES_COMMISSION }o--|| CONTRACT : from

    LEASE ||--o{ OWNER_ROI_PAYOUT : generates
    LEASE }o--|| UNIT : for
    LEASE }o--|| CUSTOMER : tenant

    TICKET ||--o{ TICKET_COMMENT : has
    TICKET }o--|| CUSTOMER : from
    TICKET }o--|| USER : assigned_to

    CAMPAIGN ||--o{ UNIT : targets

    CANCELLATION }o--|| CONTRACT : cancels
    TERMINATION }o--|| CONTRACT : terminates
    OWNERSHIP_TRANSFER }o--|| CONTRACT : transfers
    REINSTATEMENT }o--|| CONTRACT : reinstates

    USER }o--|| ROLE : has
    ROLE ||--o{ ROLE_PERMISSION : grants
    ROLE_PERMISSION }o--|| MODULE : on

    TASK }o--|| USER : assigned_to
    AUDIT_LOG }o--|| USER : by
    APPROVAL_WORKFLOW ||--o{ APPROVAL_STEP : contains
```
