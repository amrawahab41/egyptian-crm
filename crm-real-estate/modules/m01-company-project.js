export default {
  "code": "M01",
  "screens": [
    "S01-List",
    "S01-Form",
    "S01-Detail"
  ],
  "entity": "companies",
  "idPrefix": "CMP",
  "sheetTab": "Companies",
  "group": "foundation",
  "fields": [
    {
      "key": "company_name_en",
      "label": "Company Name (EN)",
      "type": "text",
      "required": true
    },
    {
      "key": "company_name_ar",
      "label": "Company Name (AR)",
      "type": "text",
      "required": true
    },
    {
      "key": "commercial_registration_cr",
      "label": "Commercial Registration (CR)",
      "type": "text",
      "required": true
    },
    {
      "key": "tax_id",
      "label": "Tax ID",
      "type": "text",
      "required": true
    },
    {
      "key": "capital",
      "label": "Capital",
      "type": "number",
      "required": true
    },
    {
      "key": "registered_address",
      "label": "Registered Address",
      "type": "text",
      "required": true
    },
    {
      "key": "parent_company",
      "label": "Parent Company",
      "type": "text",
      "required": false
    },
    {
      "key": "subsidiary_name",
      "label": "Subsidiary Name",
      "type": "text",
      "required": false
    },
    {
      "key": "subsidiary_cr",
      "label": "Subsidiary CR",
      "type": "text",
      "required": false
    },
    {
      "key": "subsidiary_tax_id",
      "label": "Subsidiary Tax ID",
      "type": "text",
      "required": false
    },
    {
      "key": "ownership",
      "label": "Ownership %",
      "type": "number",
      "required": false
    },
    {
      "key": "shareholder_name",
      "label": "Shareholder Name",
      "type": "text",
      "required": true
    },
    {
      "key": "shareholder_type",
      "label": "Shareholder Type",
      "type": "text",
      "required": false
    },
    {
      "key": "ownership_2",
      "label": "Ownership %",
      "type": "number",
      "required": true
    },
    {
      "key": "bank_name",
      "label": "Bank Name",
      "type": "text",
      "required": false
    },
    {
      "key": "bank_account_iban",
      "label": "Bank Account / IBAN",
      "type": "text",
      "required": false
    },
    {
      "key": "ownership_validation_total",
      "label": "Ownership Validation Total",
      "type": "number",
      "required": false
    },
    {
      "key": "project_name_en",
      "label": "Project Name (EN)",
      "type": "text",
      "required": true
    },
    {
      "key": "project_name_ar",
      "label": "Project Name (AR)",
      "type": "text",
      "required": true
    },
    {
      "key": "project_type",
      "label": "Project Type",
      "type": "text",
      "required": false
    },
    {
      "key": "developer",
      "label": "Developer",
      "type": "text",
      "required": false
    },
    {
      "key": "start_date",
      "label": "Start Date",
      "type": "date",
      "required": false
    },
    {
      "key": "location",
      "label": "Location",
      "type": "text",
      "required": false
    },
    {
      "key": "land_no",
      "label": "Land No.",
      "type": "text",
      "required": true
    },
    {
      "key": "sequence",
      "label": "Sequence",
      "type": "text",
      "required": false
    },
    {
      "key": "department",
      "label": "Department",
      "type": "text",
      "required": false
    },
    {
      "key": "project_inventory_link",
      "label": "Project → Inventory Link",
      "type": "text",
      "required": false
    },
    {
      "key": "project_leasing_link",
      "label": "Project → Leasing Link",
      "type": "text",
      "required": false
    },
    {
      "key": "income_account",
      "label": "Income Account",
      "type": "text",
      "required": false
    },
    {
      "key": "bank_account",
      "label": "Bank Account",
      "type": "text",
      "required": false
    },
    {
      "key": "expense_account",
      "label": "Expense Account",
      "type": "text",
      "required": false
    },
    {
      "key": "accounts_receivable_ar",
      "label": "Accounts Receivable (AR)",
      "type": "text",
      "required": false
    },
    {
      "key": "accounts_payable_ap",
      "label": "Accounts Payable (AP)",
      "type": "text",
      "required": false
    },
    {
      "key": "accruals",
      "label": "Accruals",
      "type": "text",
      "required": false
    },
    {
      "key": "work_in_progress_wip",
      "label": "Work in Progress (WIP)",
      "type": "text",
      "required": false
    },
    {
      "key": "unit_creditors",
      "label": "Unit Creditors",
      "type": "text",
      "required": false
    },
    {
      "key": "liabilities",
      "label": "Liabilities",
      "type": "text",
      "required": false
    },
    {
      "key": "journal",
      "label": "Journal",
      "type": "text",
      "required": false
    },
    {
      "key": "mandatory_fields_per_role",
      "label": "Mandatory Fields per Role",
      "type": "text",
      "required": false
    },
    {
      "key": "field_visibility_per_role",
      "label": "Field Visibility per Role",
      "type": "text",
      "required": false
    },
    {
      "key": "legal_form",
      "label": "Legal Form",
      "type": "text",
      "required": false
    },
    {
      "key": "fiscal_year_start",
      "label": "Fiscal Year Start",
      "type": "text",
      "required": false
    },
    {
      "key": "vat_trn",
      "label": "VAT / TRN",
      "type": "text",
      "required": false
    },
    {
      "key": "website",
      "label": "Website",
      "type": "text",
      "required": false
    },
    {
      "key": "industry",
      "label": "Industry",
      "type": "text",
      "required": false
    },
    {
      "key": "project_code",
      "label": "Project Code",
      "type": "text",
      "required": false
    },
    {
      "key": "land_area_feddan",
      "label": "Land Area (Feddan)",
      "type": "number",
      "required": false
    },
    {
      "key": "master_plan_file",
      "label": "Master Plan File",
      "type": "text",
      "required": false
    },
    {
      "key": "launch_date",
      "label": "Launch Date",
      "type": "date",
      "required": false
    },
    {
      "key": "project_status",
      "label": "Project Status",
      "type": "select",
      "required": false
    },
    {
      "key": "owner",
      "label": "Owner",
      "type": "text",
      "required": true
    },
    {
      "key": "owning_business_unit",
      "label": "Owning Business Unit",
      "type": "text",
      "required": false
    },
    {
      "key": "owner_team",
      "label": "Owner Team",
      "type": "text",
      "required": false
    },
    {
      "key": "created_on",
      "label": "Created On",
      "type": "text",
      "required": false
    },
    {
      "key": "created_by",
      "label": "Created By",
      "type": "text",
      "required": false
    },
    {
      "key": "modified_on",
      "label": "Modified On",
      "type": "text",
      "required": false
    },
    {
      "key": "modified_by",
      "label": "Modified By",
      "type": "text",
      "required": false
    },
    {
      "key": "currency",
      "label": "Currency",
      "type": "text",
      "required": false
    },
    {
      "key": "exchange_rate",
      "label": "Exchange Rate",
      "type": "text",
      "required": false
    },
    {
      "key": "status",
      "label": "Status",
      "type": "select",
      "required": false
    },
    {
      "key": "status_reason",
      "label": "Status Reason",
      "type": "select",
      "required": false
    },
    {
      "key": "import_sequence_number",
      "label": "Import Sequence Number",
      "type": "text",
      "required": false
    },
    {
      "key": "time_zone_rule_version_number",
      "label": "Time Zone Rule Version Number",
      "type": "text",
      "required": false
    },
    {
      "key": "utc_conversion_time_zone_code",
      "label": "UTC Conversion Time Zone Code",
      "type": "text",
      "required": false
    },
    {
      "key": "version_number",
      "label": "Version Number",
      "type": "text",
      "required": false
    }
  ],
  "statuses": {
    "Active": "Active",
    "Inactive": "Inactive"
  },
  "transitions": [],
  "views": {
    "list": {
      "columns": [
        {
          "key": "company_name_en",
          "label": "Company Name (EN)",
          "width": 1
        },
        {
          "key": "company_name_ar",
          "label": "Company Name (AR)",
          "width": 1
        },
        {
          "key": "commercial_registration_cr",
          "label": "Commercial Registration (CR)",
          "width": 1
        },
        {
          "key": "tax_id",
          "label": "Tax ID",
          "width": 1
        },
        {
          "key": "capital",
          "label": "Capital",
          "width": 1
        },
        {
          "key": "registered_address",
          "label": "Registered Address",
          "width": 1
        }
      ],
      "filters": [],
      "kpis": [],
      "kanbanBy": null
    },
    "detail": {
      "tabs": [
        {
          "key": "overview",
          "label": "Overview",
          "fields": [
            "company_name_en",
            "company_name_ar",
            "commercial_registration_cr",
            "tax_id",
            "capital",
            "registered_address",
            "parent_company",
            "subsidiary_name",
            "subsidiary_cr",
            "subsidiary_tax_id",
            "ownership",
            "shareholder_name",
            "shareholder_type",
            "ownership_2",
            "bank_name",
            "bank_account_iban",
            "ownership_validation_total",
            "project_name_en",
            "project_name_ar",
            "project_type",
            "developer",
            "start_date",
            "location",
            "land_no",
            "sequence",
            "department",
            "project_inventory_link",
            "project_leasing_link",
            "income_account",
            "bank_account",
            "expense_account",
            "accounts_receivable_ar",
            "accounts_payable_ap",
            "accruals",
            "work_in_progress_wip",
            "unit_creditors",
            "liabilities",
            "journal",
            "mandatory_fields_per_role",
            "field_visibility_per_role",
            "legal_form",
            "fiscal_year_start",
            "vat_trn",
            "website",
            "industry",
            "project_code",
            "land_area_feddan",
            "master_plan_file",
            "launch_date",
            "project_status",
            "owner",
            "owning_business_unit",
            "owner_team",
            "created_on",
            "created_by",
            "modified_on",
            "modified_by",
            "currency",
            "exchange_rate",
            "status",
            "status_reason",
            "import_sequence_number",
            "time_zone_rule_version_number",
            "utc_conversion_time_zone_code",
            "version_number"
          ]
        }
      ]
    }
  },
  "rbac": {
    "Admin": {
      "create": true,
      "read": true,
      "update": true,
      "delete": true,
      "approve": true,
      "export": true,
      "fields": {
        "hidden": [],
        "readonly": []
      }
    }
  },
  "hooks": {},
  "requirements": [
    "REQ-1-001",
    "REQ-1-002",
    "REQ-1-003",
    "REQ-1-004",
    "REQ-1-005",
    "REQ-1-006",
    "REQ-1-007",
    "REQ-1-008",
    "REQ-1-009",
    "REQ-1-010",
    "REQ-1-011",
    "REQ-1-012",
    "REQ-1-013",
    "REQ-1-014",
    "REQ-1-015",
    "REQ-1-016",
    "REQ-1-017",
    "REQ-1-018",
    "REQ-1-019",
    "REQ-1-020"
  ]
};
