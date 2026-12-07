export default {
  "code": "M15",
  "screens": [
    "S15-List",
    "S15-Form",
    "S15-Detail"
  ],
  "entity": "terminations",
  "idPrefix": "TRM",
  "sheetTab": "Terminations_Legal",
  "group": "post-sales",
  "fields": [
    {
      "key": "trm",
      "label": "TRM-00214",
      "type": "text",
      "required": false
    },
    {
      "key": "termination_no",
      "label": "Termination No.",
      "type": "text",
      "required": false
    },
    {
      "key": "customer",
      "label": "Customer",
      "type": "text",
      "required": true
    },
    {
      "key": "unit",
      "label": "Unit",
      "type": "text",
      "required": true
    },
    {
      "key": "contract",
      "label": "Contract",
      "type": "text",
      "required": true
    },
    {
      "key": "past_due_amount",
      "label": "Past Due Amount",
      "type": "number",
      "required": false
    },
    {
      "key": "overdue_days",
      "label": "Overdue Days",
      "type": "text",
      "required": false
    },
    {
      "key": "penalty",
      "label": "Penalty",
      "type": "text",
      "required": false
    },
    {
      "key": "unit_status",
      "label": "Unit Status",
      "type": "select",
      "required": false
    },
    {
      "key": "sent_to_legal_dept",
      "label": "Sent to Legal Dept.",
      "type": "text",
      "required": false
    },
    {
      "key": "legal_action",
      "label": "Legal Action",
      "type": "text",
      "required": false
    },
    {
      "key": "termination_notice",
      "label": "Termination Notice",
      "type": "text",
      "required": false
    },
    {
      "key": "legal_case_no",
      "label": "Legal Case No.",
      "type": "text",
      "required": false
    },
    {
      "key": "unit_status_after_payment",
      "label": "Unit Status After Payment",
      "type": "select",
      "required": false
    },
    {
      "key": "repriced_from_blocked",
      "label": "Repriced From (Blocked)",
      "type": "number",
      "required": false
    },
    {
      "key": "repriced_to",
      "label": "Repriced To",
      "type": "number",
      "required": false
    },
    {
      "key": "refund_after_penalties",
      "label": "Refund After Penalties",
      "type": "text",
      "required": false
    },
    {
      "key": "termination_date",
      "label": "Termination Date",
      "type": "date",
      "required": false
    },
    {
      "key": "notice_served",
      "label": "Notice Served",
      "type": "text",
      "required": false
    },
    {
      "key": "outstanding_installments",
      "label": "Outstanding Installments",
      "type": "text",
      "required": false
    },
    {
      "key": "restructure_offered",
      "label": "Restructure Offered",
      "type": "text",
      "required": false
    },
    {
      "key": "legal_firm",
      "label": "Legal Firm",
      "type": "text",
      "required": false
    },
    {
      "key": "case_number",
      "label": "Case Number",
      "type": "text",
      "required": false
    },
    {
      "key": "court_date",
      "label": "Court Date",
      "type": "date",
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
          "key": "trm",
          "label": "TRM-00214",
          "width": 1
        },
        {
          "key": "termination_no",
          "label": "Termination No.",
          "width": 1
        },
        {
          "key": "customer",
          "label": "Customer",
          "width": 1
        },
        {
          "key": "unit",
          "label": "Unit",
          "width": 1
        },
        {
          "key": "contract",
          "label": "Contract",
          "width": 1
        },
        {
          "key": "past_due_amount",
          "label": "Past Due Amount",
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
            "trm",
            "termination_no",
            "customer",
            "unit",
            "contract",
            "past_due_amount",
            "overdue_days",
            "penalty",
            "unit_status",
            "sent_to_legal_dept",
            "legal_action",
            "termination_notice",
            "legal_case_no",
            "unit_status_after_payment",
            "repriced_from_blocked",
            "repriced_to",
            "refund_after_penalties",
            "termination_date",
            "notice_served",
            "outstanding_installments",
            "restructure_offered",
            "legal_firm",
            "case_number",
            "court_date",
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
    "REQ-15-386",
    "REQ-15-387",
    "REQ-15-388",
    "REQ-15-389",
    "REQ-15-390",
    "REQ-15-391",
    "REQ-15-392",
    "REQ-15-393",
    "REQ-15-394",
    "REQ-15-395",
    "REQ-15-396",
    "REQ-15-397",
    "REQ-15-398",
    "REQ-15-399",
    "REQ-15-400",
    "REQ-15-401",
    "REQ-15-402",
    "REQ-15-403",
    "REQ-15-404",
    "REQ-15-405"
  ]
};
