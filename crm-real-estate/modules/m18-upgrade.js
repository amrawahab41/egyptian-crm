export default {
  "code": "M18",
  "screens": [
    "S18-List",
    "S18-Form",
    "S18-Detail"
  ],
  "entity": "upgrades",
  "idPrefix": "UPG",
  "sheetTab": "Unit_Upgrades",
  "group": "post-sales",
  "fields": [
    {
      "key": "upg",
      "label": "UPG-00028",
      "type": "text",
      "required": false
    },
    {
      "key": "upgrade_no",
      "label": "Upgrade No.",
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
      "key": "upgrade_fees",
      "label": "Upgrade Fees",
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
      "key": "customer_service_approval",
      "label": "Customer Service Approval",
      "type": "text",
      "required": false
    },
    {
      "key": "rejection_reason",
      "label": "Rejection Reason",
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
      "key": "reserved_new_unit_linked_to_old_ref",
      "label": "Reserved New Unit linked to Old Ref",
      "type": "text",
      "required": false
    },
    {
      "key": "paid_amount_transferred_as_down_payment",
      "label": "Paid Amount Transferred (as down payment)",
      "type": "number",
      "required": false
    },
    {
      "key": "revised_schedule",
      "label": "Revised Schedule",
      "type": "text",
      "required": false
    },
    {
      "key": "checks_recalled",
      "label": "Checks Recalled",
      "type": "text",
      "required": false
    },
    {
      "key": "new_checks_submitted",
      "label": "New Checks Submitted",
      "type": "text",
      "required": false
    },
    {
      "key": "upgrade_date",
      "label": "Upgrade Date",
      "type": "date",
      "required": false
    },
    {
      "key": "additional_area_sqm",
      "label": "Additional Area (sqm)",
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
      "key": "difference_collected",
      "label": "Difference Collected",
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
          "key": "upg",
          "label": "UPG-00028",
          "width": 1
        },
        {
          "key": "upgrade_no",
          "label": "Upgrade No.",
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
            "upg",
            "upgrade_no",
            "open_ticket",
            "old_unit",
            "new_unit",
            "old_price",
            "new_price",
            "upgrade_fees",
            "config_pdf",
            "sales_approval",
            "finance_approval",
            "customer_service_approval",
            "rejection_reason",
            "workflow_stage",
            "old_ref",
            "reserved_new_unit_linked_to_old_ref",
            "paid_amount_transferred_as_down_payment",
            "revised_schedule",
            "checks_recalled",
            "new_checks_submitted",
            "upgrade_date",
            "additional_area_sqm",
            "new_unit_price",
            "difference_collected",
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
    "REQ-18-459",
    "REQ-18-460",
    "REQ-18-461",
    "REQ-18-462",
    "REQ-18-463",
    "REQ-18-464",
    "REQ-18-465",
    "REQ-18-466",
    "REQ-18-467",
    "REQ-18-468",
    "REQ-18-469",
    "REQ-18-470",
    "REQ-18-471",
    "REQ-18-472",
    "REQ-18-473",
    "REQ-18-474",
    "REQ-18-475",
    "REQ-18-476",
    "REQ-18-477",
    "REQ-18-478"
  ]
};
