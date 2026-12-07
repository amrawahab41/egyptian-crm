export default {
  "code": "M03",
  "screens": [
    "S03-List",
    "S03-Form",
    "S03-Detail"
  ],
  "entity": "fees",
  "idPrefix": "FEE",
  "sheetTab": "Fees_Master",
  "group": "finance",
  "fields": [
    {
      "key": "fee",
      "label": "FEE-2026-01124",
      "type": "number",
      "required": false
    },
    {
      "key": "project",
      "label": "Project",
      "type": "text",
      "required": true
    },
    {
      "key": "fee_group",
      "label": "Fee Group",
      "type": "number",
      "required": false
    },
    {
      "key": "fee_2",
      "label": "Fee",
      "type": "number",
      "required": false
    },
    {
      "key": "percentage",
      "label": "Percentage",
      "type": "number",
      "required": false
    },
    {
      "key": "basis",
      "label": "Basis",
      "type": "text",
      "required": false
    },
    {
      "key": "ledger",
      "label": "Ledger",
      "type": "text",
      "required": false
    },
    {
      "key": "account",
      "label": "Account",
      "type": "text",
      "required": false
    },
    {
      "key": "is_overridden",
      "label": "Is Overridden",
      "type": "text",
      "required": false
    },
    {
      "key": "override",
      "label": "Override %",
      "type": "number",
      "required": false
    },
    {
      "key": "override_audit_log",
      "label": "Override Audit Log",
      "type": "text",
      "required": false
    },
    {
      "key": "customize",
      "label": "Customize",
      "type": "text",
      "required": false
    },
    {
      "key": "internal_approval_to_post",
      "label": "Internal Approval to Post",
      "type": "text",
      "required": false
    },
    {
      "key": "financial_event",
      "label": "Financial Event",
      "type": "text",
      "required": false
    },
    {
      "key": "calculated_fee",
      "label": "Calculated Fee",
      "type": "number",
      "required": false
    },
    {
      "key": "journal_posted",
      "label": "Journal Posted",
      "type": "text",
      "required": false
    },
    {
      "key": "settlement_status",
      "label": "Settlement Status",
      "type": "select",
      "required": false
    },
    {
      "key": "reconciliation",
      "label": "Reconciliation",
      "type": "text",
      "required": false
    },
    {
      "key": "bank_transfer_number",
      "label": "Bank Transfer Number",
      "type": "text",
      "required": true
    },
    {
      "key": "uniqueness_check",
      "label": "Uniqueness Check",
      "type": "text",
      "required": false
    },
    {
      "key": "save_blocked_on_duplicate",
      "label": "Save Blocked On Duplicate",
      "type": "text",
      "required": false
    },
    {
      "key": "late_fee",
      "label": "Late Fee %",
      "type": "number",
      "required": false
    },
    {
      "key": "grace_days",
      "label": "Grace Days",
      "type": "text",
      "required": false
    },
    {
      "key": "penalty_journal",
      "label": "Penalty Journal",
      "type": "text",
      "required": false
    },
    {
      "key": "overdue_trigger",
      "label": "Overdue Trigger",
      "type": "text",
      "required": false
    },
    {
      "key": "gl_account_ar",
      "label": "GL Account (AR)",
      "type": "text",
      "required": false
    },
    {
      "key": "cost_center",
      "label": "Cost Center",
      "type": "text",
      "required": false
    },
    {
      "key": "collection_method",
      "label": "Collection Method",
      "type": "text",
      "required": false
    },
    {
      "key": "receipt_number",
      "label": "Receipt Number",
      "type": "text",
      "required": false
    },
    {
      "key": "due_date_basis",
      "label": "Due Date Basis",
      "type": "date",
      "required": false
    },
    {
      "key": "refund_processing_days",
      "label": "Refund Processing Days",
      "type": "text",
      "required": false
    },
    {
      "key": "waived_by",
      "label": "Waived By",
      "type": "text",
      "required": false
    },
    {
      "key": "waiver_approval",
      "label": "Waiver Approval",
      "type": "text",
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
          "key": "fee",
          "label": "FEE-2026-01124",
          "width": 1
        },
        {
          "key": "project",
          "label": "Project",
          "width": 1
        },
        {
          "key": "fee_group",
          "label": "Fee Group",
          "width": 1
        },
        {
          "key": "fee_2",
          "label": "Fee",
          "width": 1
        },
        {
          "key": "percentage",
          "label": "Percentage",
          "width": 1
        },
        {
          "key": "basis",
          "label": "Basis",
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
            "fee",
            "project",
            "fee_group",
            "fee_2",
            "percentage",
            "basis",
            "ledger",
            "account",
            "is_overridden",
            "override",
            "override_audit_log",
            "customize",
            "internal_approval_to_post",
            "financial_event",
            "calculated_fee",
            "journal_posted",
            "settlement_status",
            "reconciliation",
            "bank_transfer_number",
            "uniqueness_check",
            "save_blocked_on_duplicate",
            "late_fee",
            "grace_days",
            "penalty_journal",
            "overdue_trigger",
            "gl_account_ar",
            "cost_center",
            "collection_method",
            "receipt_number",
            "due_date_basis",
            "refund_processing_days",
            "waived_by",
            "waiver_approval",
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
    "REQ-3-066",
    "REQ-3-067",
    "REQ-3-068",
    "REQ-3-069",
    "REQ-3-070",
    "REQ-3-071",
    "REQ-3-072",
    "REQ-3-073",
    "REQ-3-074",
    "REQ-3-075",
    "REQ-3-076",
    "REQ-3-077",
    "REQ-3-078",
    "REQ-3-079",
    "REQ-3-080",
    "REQ-3-081",
    "REQ-3-082",
    "REQ-3-083",
    "REQ-3-084",
    "REQ-3-085"
  ]
};
