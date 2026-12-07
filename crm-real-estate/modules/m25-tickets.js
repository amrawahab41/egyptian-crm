export default {
  "code": "M25",
  "screens": [
    "S25-List",
    "S25-Form",
    "S25-Detail"
  ],
  "entity": "tickets",
  "idPrefix": "TKT",
  "sheetTab": "Service_Tickets",
  "group": "service",
  "fields": [
    {
      "key": "tk",
      "label": "TK-00452",
      "type": "text",
      "required": false
    },
    {
      "key": "ticket_no",
      "label": "Ticket No.",
      "type": "text",
      "required": false
    },
    {
      "key": "ticket_type",
      "label": "Ticket Type",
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
      "key": "unit_details",
      "label": "Unit Details",
      "type": "text",
      "required": false
    },
    {
      "key": "financial_info",
      "label": "Financial Info",
      "type": "text",
      "required": false
    },
    {
      "key": "pdf_generation",
      "label": "PDF Generation",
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
      "key": "status_history",
      "label": "Status History",
      "type": "select",
      "required": false
    },
    {
      "key": "reopen_count",
      "label": "Reopen Count",
      "type": "text",
      "required": false
    },
    {
      "key": "assigned_team",
      "label": "Assigned Team",
      "type": "text",
      "required": false
    },
    {
      "key": "sla_due_date",
      "label": "SLA Due Date",
      "type": "date",
      "required": false
    },
    {
      "key": "escalation_level",
      "label": "Escalation Level",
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
      "key": "unit_status_impact",
      "label": "Unit Status Impact",
      "type": "select",
      "required": false
    },
    {
      "key": "linked_reservation_contract",
      "label": "Linked Reservation / Contract",
      "type": "text",
      "required": false
    },
    {
      "key": "financial_amount",
      "label": "Financial Amount",
      "type": "number",
      "required": false
    },
    {
      "key": "finance_notification",
      "label": "Finance Notification",
      "type": "text",
      "required": false
    },
    {
      "key": "legal_escalation",
      "label": "Legal Escalation",
      "type": "text",
      "required": false
    },
    {
      "key": "journal_entry",
      "label": "Journal Entry",
      "type": "text",
      "required": false
    },
    {
      "key": "channel",
      "label": "Channel",
      "type": "text",
      "required": false
    },
    {
      "key": "category",
      "label": "Category",
      "type": "text",
      "required": false
    },
    {
      "key": "priority",
      "label": "Priority",
      "type": "text",
      "required": false
    },
    {
      "key": "opened_by",
      "label": "Opened By",
      "type": "text",
      "required": false
    },
    {
      "key": "first_response_time",
      "label": "First Response Time",
      "type": "text",
      "required": false
    },
    {
      "key": "resolved_by",
      "label": "Resolved By",
      "type": "text",
      "required": false
    },
    {
      "key": "resolution_notes",
      "label": "Resolution Notes",
      "type": "text",
      "required": false
    },
    {
      "key": "reopened_count",
      "label": "Reopened Count",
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
          "key": "tk",
          "label": "TK-00452",
          "width": 1
        },
        {
          "key": "ticket_no",
          "label": "Ticket No.",
          "width": 1
        },
        {
          "key": "ticket_type",
          "label": "Ticket Type",
          "width": 1
        },
        {
          "key": "customer",
          "label": "Customer",
          "width": 1
        },
        {
          "key": "unit_details",
          "label": "Unit Details",
          "width": 1
        },
        {
          "key": "financial_info",
          "label": "Financial Info",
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
            "tk",
            "ticket_no",
            "ticket_type",
            "customer",
            "unit_details",
            "financial_info",
            "pdf_generation",
            "status",
            "status_history",
            "reopen_count",
            "assigned_team",
            "sla_due_date",
            "escalation_level",
            "audit_trail",
            "unit_status_impact",
            "linked_reservation_contract",
            "financial_amount",
            "finance_notification",
            "legal_escalation",
            "journal_entry",
            "channel",
            "category",
            "priority",
            "opened_by",
            "first_response_time",
            "resolved_by",
            "resolution_notes",
            "reopened_count",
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
    "REQ-25-597",
    "REQ-25-598",
    "REQ-25-599",
    "REQ-25-600",
    "REQ-25-601",
    "REQ-25-602",
    "REQ-25-603",
    "REQ-25-604",
    "REQ-25-605",
    "REQ-25-606",
    "REQ-25-607",
    "REQ-25-608",
    "REQ-25-609"
  ]
};
