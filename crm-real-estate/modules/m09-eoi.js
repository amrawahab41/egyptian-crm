export default {
  "code": "M09",
  "screens": [
    "S09-List",
    "S09-Form",
    "S09-Detail"
  ],
  "entity": "eoi",
  "idPrefix": "EOI",
  "sheetTab": "EOI_Requests",
  "group": "sales",
  "fields": [
    {
      "key": "eoi",
      "label": "EOI-2026-00312",
      "type": "text",
      "required": false
    },
    {
      "key": "eoi_number",
      "label": "EOI Number",
      "type": "text",
      "required": false
    },
    {
      "key": "originating_lead",
      "label": "Originating Lead",
      "type": "text",
      "required": true
    },
    {
      "key": "customer",
      "label": "Customer",
      "type": "text",
      "required": false
    },
    {
      "key": "project",
      "label": "Project",
      "type": "text",
      "required": true
    },
    {
      "key": "phase",
      "label": "Phase",
      "type": "text",
      "required": false
    },
    {
      "key": "unit_type_subtype",
      "label": "Unit Type / Subtype",
      "type": "text",
      "required": true
    },
    {
      "key": "area",
      "label": "Area",
      "type": "number",
      "required": false
    },
    {
      "key": "no_of_eois",
      "label": "No. of EOIs",
      "type": "text",
      "required": true
    },
    {
      "key": "multi_eoi_type",
      "label": "Multi-EOI Type",
      "type": "text",
      "required": false
    },
    {
      "key": "eoi_type",
      "label": "EOI Type",
      "type": "text",
      "required": false
    },
    {
      "key": "min_deposit_by_project",
      "label": "Min Deposit by Project",
      "type": "text",
      "required": false
    },
    {
      "key": "min_deposit_by_phase",
      "label": "Min Deposit by Phase",
      "type": "text",
      "required": false
    },
    {
      "key": "min_deposit_by_type",
      "label": "Min Deposit by Type",
      "type": "text",
      "required": false
    },
    {
      "key": "min_deposit_by_area",
      "label": "Min Deposit by Area",
      "type": "number",
      "required": false
    },
    {
      "key": "rules_limits",
      "label": "Rules / Limits",
      "type": "text",
      "required": false
    },
    {
      "key": "max_eois",
      "label": "Max EOIs",
      "type": "text",
      "required": false
    },
    {
      "key": "reserved",
      "label": "Reserved",
      "type": "text",
      "required": false
    },
    {
      "key": "used",
      "label": "Used",
      "type": "text",
      "required": false
    },
    {
      "key": "available_max_reserved_used",
      "label": "Available (Max-Reserved-Used)",
      "type": "text",
      "required": false
    },
    {
      "key": "min_amount",
      "label": "Min Amount",
      "type": "number",
      "required": false
    },
    {
      "key": "paid_amount",
      "label": "Paid Amount",
      "type": "number",
      "required": true
    },
    {
      "key": "payment_valid",
      "label": "Payment Valid",
      "type": "text",
      "required": false
    },
    {
      "key": "receipt_no",
      "label": "Receipt No.",
      "type": "text",
      "required": false
    },
    {
      "key": "payment_date",
      "label": "Payment Date",
      "type": "date",
      "required": false
    },
    {
      "key": "sales_approval",
      "label": "Sales Approval",
      "type": "text",
      "required": false
    },
    {
      "key": "operations_approval",
      "label": "Operations Approval",
      "type": "text",
      "required": false
    },
    {
      "key": "finance_approval",
      "label": "Finance Approval",
      "type": "text",
      "required": false
    },
    {
      "key": "workflow_stage",
      "label": "Workflow Stage",
      "type": "text",
      "required": false
    },
    {
      "key": "action",
      "label": "Action",
      "type": "text",
      "required": false
    },
    {
      "key": "transferred_amount",
      "label": "Transferred Amount",
      "type": "number",
      "required": false
    },
    {
      "key": "eoi_date",
      "label": "EOI Date",
      "type": "date",
      "required": false
    },
    {
      "key": "expiry_date",
      "label": "Expiry Date",
      "type": "date",
      "required": false
    },
    {
      "key": "preferred_floor",
      "label": "Preferred Floor",
      "type": "text",
      "required": false
    },
    {
      "key": "preferred_view",
      "label": "Preferred View",
      "type": "text",
      "required": false
    },
    {
      "key": "sales_agent",
      "label": "Sales Agent",
      "type": "text",
      "required": false
    },
    {
      "key": "source",
      "label": "Source",
      "type": "text",
      "required": false
    },
    {
      "key": "conversion_status",
      "label": "Conversion Status",
      "type": "select",
      "required": false
    },
    {
      "key": "cancellation_reason",
      "label": "Cancellation Reason",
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
          "key": "eoi",
          "label": "EOI-2026-00312",
          "width": 1
        },
        {
          "key": "eoi_number",
          "label": "EOI Number",
          "width": 1
        },
        {
          "key": "originating_lead",
          "label": "Originating Lead",
          "width": 1
        },
        {
          "key": "customer",
          "label": "Customer",
          "width": 1
        },
        {
          "key": "project",
          "label": "Project",
          "width": 1
        },
        {
          "key": "phase",
          "label": "Phase",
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
            "eoi",
            "eoi_number",
            "originating_lead",
            "customer",
            "project",
            "phase",
            "unit_type_subtype",
            "area",
            "no_of_eois",
            "multi_eoi_type",
            "eoi_type",
            "min_deposit_by_project",
            "min_deposit_by_phase",
            "min_deposit_by_type",
            "min_deposit_by_area",
            "rules_limits",
            "max_eois",
            "reserved",
            "used",
            "available_max_reserved_used",
            "min_amount",
            "paid_amount",
            "payment_valid",
            "receipt_no",
            "payment_date",
            "sales_approval",
            "operations_approval",
            "finance_approval",
            "workflow_stage",
            "action",
            "transferred_amount",
            "eoi_date",
            "expiry_date",
            "preferred_floor",
            "preferred_view",
            "sales_agent",
            "source",
            "conversion_status",
            "cancellation_reason",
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
    "REQ-9-255",
    "REQ-9-256",
    "REQ-9-257",
    "REQ-9-258",
    "REQ-9-259",
    "REQ-9-260",
    "REQ-9-261",
    "REQ-9-262",
    "REQ-9-263",
    "REQ-9-264",
    "REQ-9-265",
    "REQ-9-266",
    "REQ-9-267",
    "REQ-9-268",
    "REQ-9-269"
  ]
};
