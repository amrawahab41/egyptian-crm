export default {
  "code": "M19",
  "screens": [
    "S19-List",
    "S19-Form",
    "S19-Detail"
  ],
  "entity": "downgrades",
  "idPrefix": "DWN",
  "sheetTab": "Unit_Downgrades",
  "group": "post-sales",
  "fields": [
    {
      "key": "dwn",
      "label": "DWN-00019",
      "type": "text",
      "required": false
    },
    {
      "key": "downgrade_no",
      "label": "Downgrade No.",
      "type": "text",
      "required": false
    },
    {
      "key": "open_ticket",
      "label": "Open Ticket",
      "type": "text",
      "required": true
    },
    {
      "key": "old_unit",
      "label": "Old Unit",
      "type": "text",
      "required": false
    },
    {
      "key": "new_unit",
      "label": "New Unit",
      "type": "text",
      "required": true
    },
    {
      "key": "old_price",
      "label": "Old Price",
      "type": "number",
      "required": false
    },
    {
      "key": "new_price",
      "label": "New Price",
      "type": "number",
      "required": false
    },
    {
      "key": "downgrade_fees",
      "label": "Downgrade Fees",
      "type": "number",
      "required": false
    },
    {
      "key": "config_pdf",
      "label": "Config PDF",
      "type": "text",
      "required": false
    },
    {
      "key": "sales_approval",
      "label": "Sales Approval",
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
      "key": "directors_approval",
      "label": "Directors Approval",
      "type": "text",
      "required": false
    },
    {
      "key": "cfo_approval",
      "label": "CFO Approval",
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
      "key": "old_ref",
      "label": "Old Ref #",
      "type": "text",
      "required": false
    },
    {
      "key": "paid_amount_transferred",
      "label": "Paid Amount Transferred",
      "type": "number",
      "required": false
    },
    {
      "key": "less_fees",
      "label": "Less Fees",
      "type": "number",
      "required": false
    },
    {
      "key": "maintenance_difference",
      "label": "Maintenance Difference",
      "type": "text",
      "required": false
    },
    {
      "key": "net_transfer",
      "label": "Net Transfer",
      "type": "text",
      "required": false
    },
    {
      "key": "revised_schedule",
      "label": "Revised Schedule",
      "type": "text",
      "required": false
    },
    {
      "key": "downgrade_date",
      "label": "Downgrade Date",
      "type": "date",
      "required": false
    },
    {
      "key": "reduced_area_sqm",
      "label": "Reduced Area (sqm)",
      "type": "number",
      "required": false
    },
    {
      "key": "new_unit_price",
      "label": "New Unit Price",
      "type": "number",
      "required": false
    },
    {
      "key": "credit_note",
      "label": "Credit Note",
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
          "key": "dwn",
          "label": "DWN-00019",
          "width": 1
        },
        {
          "key": "downgrade_no",
          "label": "Downgrade No.",
          "width": 1
        },
        {
          "key": "open_ticket",
          "label": "Open Ticket",
          "width": 1
        },
        {
          "key": "old_unit",
          "label": "Old Unit",
          "width": 1
        },
        {
          "key": "new_unit",
          "label": "New Unit",
          "width": 1
        },
        {
          "key": "old_price",
          "label": "Old Price",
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
            "dwn",
            "downgrade_no",
            "open_ticket",
            "old_unit",
            "new_unit",
            "old_price",
            "new_price",
            "downgrade_fees",
            "config_pdf",
            "sales_approval",
            "finance_approval",
            "directors_approval",
            "cfo_approval",
            "workflow_stage",
            "old_ref",
            "paid_amount_transferred",
            "less_fees",
            "maintenance_difference",
            "net_transfer",
            "revised_schedule",
            "downgrade_date",
            "reduced_area_sqm",
            "new_unit_price",
            "credit_note",
            "effective_date",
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
    "REQ-19-491",
    "REQ-19-492",
    "REQ-19-493",
    "REQ-19-494",
    "REQ-19-495",
    "REQ-19-496",
    "REQ-19-497",
    "REQ-19-498",
    "REQ-19-499",
    "REQ-19-500",
    "REQ-19-501",
    "REQ-19-502",
    "REQ-19-503",
    "REQ-19-504",
    "REQ-19-505",
    "REQ-19-506",
    "REQ-19-507",
    "REQ-19-508",
    "REQ-19-509",
    "REQ-19-510"
  ]
};
