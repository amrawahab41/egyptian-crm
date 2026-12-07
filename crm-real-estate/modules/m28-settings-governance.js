export default {
  "code": "M28",
  "screens": [
    "S28-List",
    "S28-Form",
    "S28-Detail"
  ],
  "entity": "settings",
  "idPrefix": "SET",
  "sheetTab": "System_Settings",
  "group": "governance",
  "fields": [
    {
      "key": "cfg",
      "label": "CFG-2026-0041",
      "type": "text",
      "required": false
    },
    {
      "key": "key",
      "label": "Key",
      "type": "text",
      "required": true
    },
    {
      "key": "request_change",
      "label": "Request Change",
      "type": "text",
      "required": false
    },
    {
      "key": "impact_check",
      "label": "Impact Check",
      "type": "text",
      "required": false
    },
    {
      "key": "owner_approval",
      "label": "Owner Approval",
      "type": "text",
      "required": false
    },
    {
      "key": "escalation_over_financial_limit",
      "label": "Escalation (over financial limit)",
      "type": "text",
      "required": false
    },
    {
      "key": "publish_with_effective_date",
      "label": "Publish with Effective Date",
      "type": "date",
      "required": false
    },
    {
      "key": "status",
      "label": "Status",
      "type": "select",
      "required": false
    },
    {
      "key": "assigned_task",
      "label": "Assigned Task",
      "type": "text",
      "required": false
    },
    {
      "key": "queue",
      "label": "Queue",
      "type": "text",
      "required": false
    },
    {
      "key": "due_date",
      "label": "Due Date",
      "type": "date",
      "required": false
    },
    {
      "key": "sla",
      "label": "SLA",
      "type": "text",
      "required": false
    },
    {
      "key": "reminder",
      "label": "Reminder",
      "type": "text",
      "required": false
    },
    {
      "key": "escalation",
      "label": "Escalation",
      "type": "text",
      "required": false
    },
    {
      "key": "closure_result",
      "label": "Closure Result",
      "type": "text",
      "required": false
    },
    {
      "key": "fee",
      "label": "Fee",
      "type": "number",
      "required": false
    },
    {
      "key": "company",
      "label": "Company",
      "type": "text",
      "required": false
    },
    {
      "key": "gl_account",
      "label": "GL Account",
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
      "key": "project",
      "label": "Project",
      "type": "text",
      "required": false
    },
    {
      "key": "phase",
      "label": "Phase",
      "type": "text",
      "required": false
    },
    {
      "key": "type",
      "label": "Type",
      "type": "text",
      "required": false
    },
    {
      "key": "deposit_tier",
      "label": "Deposit Tier",
      "type": "text",
      "required": false
    },
    {
      "key": "who_can_change",
      "label": "Who Can Change",
      "type": "text",
      "required": false
    },
    {
      "key": "financial_limit_for_escalation",
      "label": "Financial Limit for Escalation",
      "type": "text",
      "required": false
    },
    {
      "key": "audit_trail",
      "label": "Audit Trail",
      "type": "text",
      "required": false
    },
    {
      "key": "rollback",
      "label": "Rollback",
      "type": "text",
      "required": false
    },
    {
      "key": "config_version",
      "label": "Config Version",
      "type": "text",
      "required": false
    },
    {
      "key": "change_ticket",
      "label": "Change Ticket",
      "type": "text",
      "required": false
    },
    {
      "key": "effective_date",
      "label": "Effective Date",
      "type": "date",
      "required": false
    },
    {
      "key": "changed_by",
      "label": "Changed By",
      "type": "text",
      "required": false
    },
    {
      "key": "rollback_plan",
      "label": "Rollback Plan",
      "type": "text",
      "required": false
    },
    {
      "key": "approval_reference",
      "label": "Approval Reference",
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
      "key": "status_2",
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
          "key": "cfg",
          "label": "CFG-2026-0041",
          "width": 1
        },
        {
          "key": "key",
          "label": "Key",
          "width": 1
        },
        {
          "key": "request_change",
          "label": "Request Change",
          "width": 1
        },
        {
          "key": "impact_check",
          "label": "Impact Check",
          "width": 1
        },
        {
          "key": "owner_approval",
          "label": "Owner Approval",
          "width": 1
        },
        {
          "key": "escalation_over_financial_limit",
          "label": "Escalation (over financial limit)",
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
            "cfg",
            "key",
            "request_change",
            "impact_check",
            "owner_approval",
            "escalation_over_financial_limit",
            "publish_with_effective_date",
            "status",
            "assigned_task",
            "queue",
            "due_date",
            "sla",
            "reminder",
            "escalation",
            "closure_result",
            "fee",
            "company",
            "gl_account",
            "journal",
            "project",
            "phase",
            "type",
            "deposit_tier",
            "who_can_change",
            "financial_limit_for_escalation",
            "audit_trail",
            "rollback",
            "config_version",
            "change_ticket",
            "effective_date",
            "changed_by",
            "rollback_plan",
            "approval_reference",
            "owner",
            "owning_business_unit",
            "owner_team",
            "created_on",
            "created_by",
            "modified_on",
            "modified_by",
            "currency",
            "exchange_rate",
            "status_2",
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
    "REQ-28-637",
    "REQ-28-638",
    "REQ-28-639",
    "REQ-28-640",
    "REQ-28-641",
    "REQ-28-642",
    "REQ-28-643",
    "REQ-28-644",
    "REQ-28-645",
    "REQ-28-646",
    "REQ-28-647",
    "REQ-28-648",
    "REQ-28-649",
    "REQ-28-650",
    "REQ-28-651",
    "REQ-28-652"
  ]
};
